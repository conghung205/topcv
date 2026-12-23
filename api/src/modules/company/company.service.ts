import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role } from '../auth/type';
import { DataSource, IsNull, Repository } from 'typeorm';
import { UserEntity } from '../auth/user.entity';
import { CompanyEntity } from './company.entity';
import { CompanyAddressEntity } from './companyAddress.entity';
import { WardEntity } from '../province/ward.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateCompanyDto } from './company.dto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { RecruiterEntity } from '../recruiter/recruiter.entity';

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(CompanyEntity)
    private readonly companyRepository: Repository<CompanyEntity>,
    @InjectRepository(CompanyAddressEntity)
    private readonly companyAddressRepository: Repository<CompanyAddressEntity>,
    @InjectRepository(RecruiterEntity)
    private readonly recruiterRepository: Repository<RecruiterEntity>,
    private readonly dataSource: DataSource,
    private readonly cloudinaryService: CloudinaryService,
  ) {}
  async getMe(userId: string) {
    const { entities, raw } = await this.companyRepository
      .createQueryBuilder('company')
      .innerJoin(
        'recruiter',
        'recruiter',
        'recruiter.company_id = company.id AND recruiter.user_id = :userId AND recruiter.deleted_at IS NULL',
        { userId },
      )
      .leftJoin(
        'company_address',
        'address',
        'address.company_id = company.id AND address.deleted_at IS NULL',
      )
      .leftJoin('address.ward', 'ward')
      .leftJoin('province', 'province', 'province.id = ward.province_id')
      .select([
        'company.id',
        'company.tax',
        'company.name',
        'company.name_eng',
        'company.description',
        'company.email',
        'company.phone',
        'company.website',
        'company.rate',
        'company.image',
        'company.created_at',
        `COALESCE(
            json_agg(
              json_build_object(
                'id', CAST(address.id AS text),
                'address_detail', address.address_detail,
                'ward_id', CAST(ward.id AS text),
                'ward_name', ward.name,
                'province_id', CAST(ward.province_id AS text),
                'province_name', province.name
              ) ORDER BY address.id
            ) FILTER (WHERE address.id IS NOT NULL),
            '[]'::json
          ) AS addresses`,
      ])
      .addSelect(
        `json_build_object(
          'id', recruiter.id,
          'name', recruiter.name,
          'phone', recruiter.phone,
          'gender', recruiter.gender,
          'company_role', recruiter.company_role
        )`,
        'recruiter',
      )
      .where('company.deleted_at IS NULL')
      .andWhere('recruiter.active = true')
      .groupBy('company.id')
      .addGroupBy('recruiter.id')
      .getRawAndEntities();

    const company = entities[0];
    const recruiter = raw[0]?.recruiter;

    if (!company || !recruiter) {
      throw new NotFoundException();
    }

    const addresses = raw[0]?.addresses ?? [];

    return {
      recruiter,
      company: {
        id: company.id,
        tax: company.tax,
        name: company.name,
        name_eng: company.name_eng,
        description: company.description,
        email: company.email,
        phone: company.phone,
        website: company.website,
        rate: company.rate,
        created_at: company.created_at,
        addresses: addresses,
      },
    };
  }

  // update
  async update(userId: string, dto: UpdateCompanyDto) {
    const { addresses, email, ...companyFields } = dto;

    const companyChanges = Object.fromEntries(
      Object.entries(companyFields).filter(([, value]) => value !== undefined),
    );

    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();
    if (!['OWNER', 'ADMIN'].includes(recruiter.company_role)) {
      throw new ForbiddenException();
    }

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      deleted_at: IsNull(),
    });
    if (!company) throw new NotFoundException();

    // if has data
    const hasCompanyChanges = Object.keys(companyChanges).length > 0;
    const hasAddressChanges = addresses !== undefined;
    const hasEmailChanges = email !== undefined;

    if (hasCompanyChanges || hasAddressChanges || hasEmailChanges) {
      await this.dataSource.transaction(async (manager) => {
        const companyAddress = await manager.findBy(CompanyAddressEntity, {
          company_id: company.id,
          deleted_at: IsNull(),
        });

        // insert companyAddress hashmap
        const companyAddressMap: Record<string, CompanyAddressEntity> = {};
        companyAddress.forEach((cad) => {
          companyAddressMap[cad.id] = cad;
        });

        // if hasCompanyChanges
        if (hasCompanyChanges) {
          const result = await manager.update(
            CompanyEntity,
            { id: company.id, deleted_at: IsNull() },
            companyChanges,
          );

          if (result.affected === 0) {
            throw new NotFoundException();
          }
        }

        // if has email
        if (email !== undefined) {
          const normalizedEmail = email.trim().toLowerCase();

          const existingCompany = await manager.findOneBy(CompanyEntity, {
            email: normalizedEmail,
            deleted_at: IsNull(),
          });

          if (existingCompany && existingCompany.id !== company.id) {
            throw new ConflictException();
          }

          const companyResult = await manager.update(
            CompanyEntity,
            { id: company.id, deleted_at: IsNull() },
            { email: normalizedEmail },
          );

          if (companyResult.affected === 0) {
            throw new NotFoundException();
          }
        }

        // if address is empty
        if (addresses?.length === 0) {
          await manager.update(
            CompanyAddressEntity,
            {
              company_id: company.id,
              deleted_at: IsNull(),
            },
            { deleted_at: new Date() },
          );
        } else {
          // if has Addresses
          for (const { id, ward_id, address_detail } of addresses ?? []) {
            // if Addresses payload not exits id is insert
            if (id === undefined) {
              if (!ward_id || !address_detail?.trim()) {
                throw new BadRequestException();
              }

              const ward = await manager.findOneBy(WardEntity, {
                id: ward_id,
              });

              if (!ward) throw new BadRequestException();

              await manager.insert(CompanyAddressEntity, {
                company_id: company.id,
                ward_id,
                address_detail,
              });
              continue;
            }

            // check id hasOwn company
            if (!Object.hasOwn(companyAddressMap, id)) {
              throw new NotFoundException();
            }

            const changes = {
              ...(ward_id !== undefined ? { ward_id } : {}),
              ...(address_detail !== undefined ? { address_detail } : {}),
            };

            if (Object.keys(changes).length > 0) {
              if (ward_id !== undefined) {
                const ward = await manager.findOneBy(WardEntity, {
                  id: ward_id,
                });

                if (!ward) {
                  throw new BadRequestException();
                }
              }
              const result = await manager.update(
                CompanyAddressEntity,
                { id, company_id: company.id, deleted_at: IsNull() },
                changes,
              );

              if (result.affected === 0) {
                throw new NotFoundException();
              }
            }
          }
        }
      });
    }

    return this.getMyCompany(company.id);
  }

  async getMyCompany(companyId: string) {
    const company = await this.companyRepository
      .createQueryBuilder('company')
      .leftJoin('company.addresses', 'address', 'address.deleted_at IS NULL')
      .leftJoin('address.ward', 'ward')
      .select([
        'company.id',
        'company.tax',
        'company.name',
        'company.name_eng',
        'company.description',
        'company.email',
        'company.phone',
        'company.website',
        'company.rate',
        'company.image',
        'company.created_at',
        'address.id',
        'address.address_detail',
        'ward.id',
        'ward.province_id',
      ])
      .where('company.id = :companyId', { companyId })
      .andWhere('company.deleted_at IS NULL')
      .getOne();

    if (!company) {
      throw new NotFoundException();
    }

    const addresses =
      company.addresses?.map((address) => ({
        id: address.id,
        ward_id: address.ward?.id ?? null,
        province_id: address.ward?.province_id ?? null,
        address_detail: address.address_detail,
      })) ?? [];

    return {
      id: company.id,
      tax: company.tax,
      name: company.name,
      name_eng: company.name_eng,
      description: company.description,
      email: company.email,
      phone: company.phone,
      website: company.website,
      rate: company.rate,
      created_at: company.created_at,
      addresses: addresses,
    };
  }

  // update image
  async uploadImage(userId: string, file: Express.Multer.File) {
    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();
    if (!['OWNER', 'ADMIN'].includes(recruiter.company_role)) {
      throw new ForbiddenException();
    }

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      deleted_at: IsNull(),
    });
    if (!company) throw new NotFoundException();

    // upload to cloudinary
    const upload = await this.cloudinaryService.uploadAvatar(file.buffer);

    // update db
    const result = await this.companyRepository.update(
      {
        id: company.id,
        deleted_at: IsNull(),
      },
      {
        image: upload.secure_url,
        modified_at: new Date(),
        modified_by: userId,
      },
    );

    if (result.affected !== 1) {
      throw new NotFoundException('company not found');
    }

    return {
      image: upload.secure_url,
    };
  }
}
