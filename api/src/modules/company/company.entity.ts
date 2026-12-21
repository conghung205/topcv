import { Column, Entity, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { BaseAppEntity } from '../../common/base/entity';
import { UserEntity } from '../auth/user.entity';
import { CompanyAddressEntity } from './companyAddress.entity';

@Entity('company')
export class CompanyEntity extends BaseAppEntity {
  @Column({ type: 'text', nullable: true })
  tax: string;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text', nullable: true })
  name_eng: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true })
  phone: string;

  @Column({ type: 'text', nullable: true })
  website: string;

  @Column({ type: 'int', nullable: true })
  rate: number;

  @Column({ type: 'text', nullable: true })
  image?: string | null;

  @OneToMany(() => CompanyAddressEntity, (address) => address.company)
  addresses: CompanyAddressEntity[];
}
