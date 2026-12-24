import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CompanyJobsQueryDto, CreateJobDto } from './job.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CompanyEntity } from '../company/company.entity';
import { DataSource, In, IsNull, Not, Repository } from 'typeorm';
import { CompanyAddressEntity } from '../company/companyAddress.entity';
import { CategoryEntity } from '../category/category.entity';
import { JobEntity } from './entity/job.entity';
import {
  PaginationQueryDto,
  SearchPaginationQueryDto,
} from '../../common/base/dto';
import { JobAddressEntity } from './entity/jobAddress.entity';
import { CandidateEntity } from '../candidate/candidate.entity';
import { JobApplicationEntity } from '../jobApplication/jobApplication.entity';
import { SavedJobEntity } from '../saveJob/savedJob.entity';
import { RecruiterEntity } from '../recruiter/recruiter.entity';

@Injectable()
export class JobService {
  constructor(
    @InjectRepository(JobEntity)
    private readonly jobRepository: Repository<JobEntity>,
    @InjectRepository(CompanyEntity)
    private readonly companyRepository: Repository<CompanyEntity>,
    @InjectRepository(CompanyAddressEntity)
    private readonly companyAddressRepository: Repository<CompanyAddressEntity>,
    @InjectRepository(CandidateEntity)
    private readonly candidateRepository: Repository<CandidateEntity>,
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
    @InjectRepository(JobApplicationEntity)
    private readonly jobApplicationRepository: Repository<JobApplicationEntity>,
    @InjectRepository(SavedJobEntity)
    private readonly savedJobRepository: Repository<SavedJobEntity>,
    @InjectRepository(RecruiterEntity)
    private readonly recruiterRepository: Repository<RecruiterEntity>,

    private readonly dataSource: DataSource,
  ) {}

  // validateSalaryRange
  private validateSalaryRange(min?: number | null, max?: number | null): void {
    if (min != null && max != null && min > max) {
      throw new BadRequestException(
        'The minimum wage must be less than or equal to the maximum wage.',
      );
    }
  }

  private validateExperienceRange(
    min?: number | null,
    max?: number | null,
  ): void {
    if (min != null && max != null && min > max) {
      throw new BadRequestException(
        'The maximum experience must be greater than or equal to the minimum experience.',
      );
    }
  }

  // findJobDetail
  private async findJobDetail(
    jobId: string,
    userId: string | undefined,
    companyId?: string | undefined,
  ) {
    let application: JobApplicationEntity | null = null;
    let hasSaved = false;

    if (userId) {
      const candidate = await this.candidateRepository.findOneBy({
        user_id: userId,
        deleted_at: IsNull(),
      });

      if (candidate) {
        application = await this.jobApplicationRepository.findOneBy({
          job_id: jobId,
          candidate_id: candidate.id,
          status: Not(In(['WITHDRAWN', 'REJECTED'])),
        });

        hasSaved = await this.savedJobRepository.existsBy({
          candidate_id: candidate.id,
          job_id: jobId,
          deleted_at: IsNull(),
        });
      }
    }

    const query = await this.jobRepository
      .createQueryBuilder('job')
      .innerJoin('job.company', 'company', 'company.deleted_at IS NULL')
      .innerJoin('job.category', 'category', 'category.deleted_at IS NULL')
      .leftJoin('job.jobAddresses', 'address', 'address.deleted_at IS NULL')
      .leftJoin(
        'address.companyAddress',
        'companyAddress',
        'companyAddress.deleted_at IS NULL',
      )
      .leftJoin('companyAddress.ward', 'ward')
      .leftJoin('province', 'province', 'province.id = ward.province_id')
      .select([
        'job.id AS id',
        'job.title AS title',
        'job.description AS description',
        'job.requirement AS requirement',
        'job.benefit AS benefit',
        'job.min_experience_months AS min_experience_months',
        'job.max_experience_months AS max_experience_months',
        'job.due_date AS due_date',
        'job.min_salary AS min_salary',
        'job.max_salary AS max_salary',
        'job.category_id AS category_id',
        'job.quantity AS quantity',
        'job.qualification AS qualification',
        'job.work_type AS work_type',
        'job.working_time AS working_time',
        'job.created_at AS created_at',
        'job.active AS active',
        'company.name AS company_name',
        'category.name AS category_name',
        `json_agg(
          json_build_object(
            'company_address_id', CAST("companyAddress"."id" AS text),
            'address_detail', "companyAddress"."address_detail",
            'ward_name', ward.name,
            'province_name', province.name
          )
        ) FILTER (WHERE "companyAddress"."id" IS NOT NULL) AS "jobAddresses"`,
        `(
          job.due_date IS NOT NULL
          AND job.due_date < (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Ho_Chi_Minh')::date
        ) AS is_expired`,
      ])
      .where('job.id = :jobId', { jobId })
      .andWhere('job.deleted_at IS NULL')
      .andWhere('company.active = true')
      .groupBy('job.id')
      .addGroupBy('company.id')
      .addGroupBy('category.id');

    if (companyId !== undefined) {
      query.andWhere('job.company_id = :companyId', { companyId });
    } else {
      query.andWhere('job.active = true');
    }

    const job = await query.getRawOne();

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    return {
      items: {
        ...job,
        jobAddresses: job.jobAddresses ?? [],
        has_applied: !!application,
        application_id: application?.id ?? null,
        has_saved: hasSaved,
      },
    };
  }

  // get many
  async getJobs(
    userId: string | undefined,
    query: SearchPaginationQueryDto,
    savedByCandidateId?: string,
    companyId?: string,
    status?: string,
  ) {
    const { page, limit } = query;
    const search = query.search?.trim();

    // find candidateId
    let candidateId = savedByCandidateId ?? null;
    if (!candidateId && userId && companyId === undefined) {
      const candidate = await this.candidateRepository.findOneBy({
        user_id: userId,
        deleted_at: IsNull(),
      });

      candidateId = candidate?.id ?? null;
    }

    const baseQuery = this.jobRepository
      .createQueryBuilder('job')
      .innerJoin('job.company', 'company', 'company.deleted_at IS NULL')
      .innerJoin('job.category', 'category', 'category.deleted_at IS NULL')
      .where('job.deleted_at IS NULL')
      .andWhere('company.active = true');

    if (savedByCandidateId) {
      baseQuery.innerJoin(
        'saved_job',
        'saved',
        `saved.job_id = job.id
          AND saved.candidate_id = :candidateId
          AND saved.deleted_at IS NULL`,
        { candidateId: savedByCandidateId },
      );
    }

    if (search) {
      baseQuery.andWhere('job.title ILIKE :search', {
        search: `%${search}%`,
      });
    }

    if (companyId !== undefined) {
      baseQuery.andWhere('company.id = :companyId', { companyId });
      if (status !== undefined) {
        baseQuery.andWhere('job.active = :active', {
          active: status === 'active',
        });
      }
    } else {
      baseQuery.andWhere('job.active = true');
    }

    // count to get total
    const countResult = await baseQuery
      .clone()
      .select('COUNT(*)', 'total')
      .getRawOne();
    const total = Number(countResult?.total ?? 0);

    // jobsQuery
    const jobsQuery = await baseQuery
      .clone()
      .leftJoin('job.jobAddresses', 'address', 'address.deleted_at IS NULL')
      .leftJoin(
        'address.companyAddress',
        'companyAddress',
        'companyAddress.deleted_at IS NULL',
      )
      .leftJoin('companyAddress.ward', 'ward')
      .leftJoin('province', 'province', 'province.id = ward.province_id')
      .select([
        'job.id AS id',
        'job.title AS title',
        'job.requirement AS requirement',
        'job.due_date AS due_date',
        'job.qualification AS qualification',
        'job.work_type AS work_type',
        'job.working_time AS working_time',
        'job.active AS active',
        'company.name AS company_name',
        'category.name AS category_name',
        `json_agg(
          json_build_object(
            'company_address_id', CAST("companyAddress"."id" AS text),
            'address_detail', "companyAddress"."address_detail",
            'ward_name', ward.name,
            'province_name', province.name
          )
        ) FILTER (WHERE "companyAddress"."id" IS NOT NULL) AS "jobAddresses"`,
      ])
      .groupBy('job.id')
      .addGroupBy('company.id')
      .addGroupBy('category.id')
      .orderBy('job.id', 'DESC')
      .limit(limit)
      .offset((page - 1) * limit);

    // if User is candidate
    if (candidateId != null) {
      jobsQuery
        .addSelect(
          `EXISTS (
        SELECT 1
        FROM saved_job sj
        WHERE sj.job_id = job.id
          AND sj.candidate_id = :viewerCandidateId
          AND sj.deleted_at IS NULL
      )`,
          'has_saved',
        )
        .setParameter('viewerCandidateId', candidateId);
    }

    const jobs = await jobsQuery.getRawMany();

    return {
      items: jobs.map((job) => ({
        ...job,
        jobAddresses: job.jobAddresses ?? [],
        ...(companyId === undefined
          ? { has_saved: job.has_saved ?? false }
          : {}),
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // get jobs with company
  async getJobsWithCompany(userId: string, query: CompanyJobsQueryDto) {
    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      active: true,
      deleted_at: IsNull(),
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return this.getJobs(userId, query, undefined, company.id, query.status);
  }

  // get one
  async getJob(jobId: string, userId: string | undefined) {
    return this.findJobDetail(jobId, userId);
  }

  async getJobMe(jobId: string, userId: string) {
    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      active: true,
      deleted_at: IsNull(),
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return this.findJobDetail(jobId, undefined, company.id);
  }

  // create job
  async createJob(userId: string, dto: CreateJobDto) {
    // validateSalaryRange and experienceRange
    this.validateSalaryRange(dto.min_salary, dto.max_salary);
    this.validateExperienceRange(
      dto.min_experience_months,
      dto.max_experience_months,
    );

    const { company_address_ids, ...jobFields } = dto;
    const companyAddressIds = Array.from(new Set(company_address_ids));

    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      active: true,
      deleted_at: IsNull(),
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const category = await this.categoryRepository.findOneBy({
      id: dto.category_id,
      active: true,
      deleted_at: IsNull(),
    });

    if (!category) {
      throw new BadRequestException('Invalid category');
    }

    const matchedAddresses = await this.companyAddressRepository.findBy({
      id: In(companyAddressIds),
      company_id: company.id,
      deleted_at: IsNull(),
    });

    if (matchedAddresses.length !== companyAddressIds.length) {
      throw new BadRequestException('Invalid company address');
    }

    // insert table
    const job = await this.dataSource.transaction(async (manager) => {
      const savedJob = await manager.save(JobEntity, {
        ...jobFields,
        company_id: company.id,
      });

      const jobAddresses = matchedAddresses.map((address) => ({
        job_id: savedJob.id,
        company_address_id: address.id,
      }));

      await manager.insert(JobAddressEntity, jobAddresses);

      return savedJob;
    });

    return this.getJob(job.id, userId);
  }

  // update Job
  async updateJob(userId: string, jobId: string, dto: Partial<CreateJobDto>) {
    const { company_address_ids, ...jobFields } = dto;

    const jobChanges = Object.fromEntries(
      Object.entries(jobFields).filter(([, value]) => value !== undefined),
    );

    // has data changes
    const hasJobChanges = Object.keys(jobChanges).length > 0;

    // if company_address_ids is empty array
    if (company_address_ids !== undefined) {
      if (
        !Array.isArray(company_address_ids) ||
        company_address_ids.length === 0
      ) {
        throw new BadRequestException();
      }
    }

    // find company
    const recruiter = await this.recruiterRepository.findOneBy({
      user_id: userId,
      active: true,
      deleted_at: IsNull(),
    });
    if (!recruiter) throw new NotFoundException();

    const company = await this.companyRepository.findOneBy({
      id: recruiter.company_id,
      active: true,
      deleted_at: IsNull(),
    });
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    await this.dataSource.transaction(async (manager) => {
      // find job
      const job = await manager.findOneBy(JobEntity, {
        id: jobId,
        company_id: company.id,
        deleted_at: IsNull(),
      });
      if (!job) throw new NotFoundException();

      // validateSalaryRange and validateExperienceRange
      this.validateSalaryRange(
        dto.min_salary === undefined ? job.min_salary : dto.min_salary,
        dto.max_salary === undefined ? job.max_salary : dto.max_salary,
      );
      this.validateExperienceRange(
        dto.min_experience_months === undefined
          ? job.min_experience_months
          : dto.min_experience_months,
        dto.max_experience_months === undefined
          ? job.max_experience_months
          : dto.max_experience_months,
      );

      // check category
      if (
        dto.category_id !== undefined &&
        dto.category_id !== job.category_id
      ) {
        const category = await manager.findOneBy(CategoryEntity, {
          id: dto.category_id,
          active: true,
          deleted_at: IsNull(),
        });

        if (!category) throw new BadRequestException('Invalid category');
      }

      // if has address
      let hasAddressChanges = false;
      if (company_address_ids !== undefined) {
        const companyAddressIds = Array.from(new Set(company_address_ids));
        const matchedAddresses = await manager.findBy(CompanyAddressEntity, {
          id: In(companyAddressIds),
          company_id: company.id,
          deleted_at: IsNull(),
        });

        if (matchedAddresses.length !== companyAddressIds.length) {
          throw new BadRequestException('Invalid company address');
        }

        // get jobAddress
        const jobAddress = await manager.findBy(JobAddressEntity, {
          job_id: job.id,
          deleted_at: IsNull(),
        });

        // Get current Address Id
        const currentAddressIds = jobAddress.map(
          (row) => row.company_address_id,
        );

        // if the DB does not yet have ID from the payload, add it to the DB
        const addressesToAdd = companyAddressIds.filter(
          (addressId) => !currentAddressIds.includes(addressId),
        );

        // If it exists in the DB but is absent from the payload, perform a soft delete.
        const jobAddressRowsToRemove = jobAddress.filter(
          (row) => !companyAddressIds.includes(row.company_address_id),
        );

        hasAddressChanges =
          addressesToAdd.length > 0 || jobAddressRowsToRemove.length > 0;

        if (jobAddressRowsToRemove.length > 0) {
          await manager.update(
            JobAddressEntity,
            {
              job_id: job.id,
              id: In(jobAddressRowsToRemove.map((row) => row.id)),
              deleted_at: IsNull(),
            },
            { deleted_at: new Date() },
          );
        }

        if (addressesToAdd.length > 0) {
          await manager.insert(
            JobAddressEntity,
            addressesToAdd.map((addressId) => ({
              job_id: job.id,
              company_address_id: addressId,
            })),
          );
        }
      }

      // if has Changes
      if (hasJobChanges || hasAddressChanges) {
        await manager.update(
          JobEntity,
          {
            id: jobId,
            company_id: company.id,
            deleted_at: IsNull(),
          },
          {
            ...jobChanges,
            modified_at: new Date(),
            modified_by: userId,
          },
        );
      }
    });

    return this.findJobDetail(jobId, undefined, company.id);
  }

  // delete job
  async softDelete(jobId: string, userId: string) {
    // find company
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
    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const result = await this.jobRepository.update(
      {
        id: jobId,
        deleted_at: IsNull(),
        company_id: company.id,
      },
      {
        deleted_at: new Date(),
        deleted_by: userId,
      },
    );

    if (result.affected === 0) throw new NotFoundException();
  }
}
