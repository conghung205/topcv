import { Column, Entity } from 'typeorm';
import { BaseAppEntity } from '../../common/base/entity';

type CompanyRole = 'OWNER' | 'ADMIN' | 'MEMBER';
@Entity('recruiter')
export class RecruiterEntity extends BaseAppEntity {
  @Column({ type: 'bigint' })
  user_id: string;

  @Column({ type: 'bigint' })
  company_id: string;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text' })
  phone: string;

  @Column({ type: 'text' })
  gender: string;

  @Column({ type: 'text' })
  image: string;

  @Column({ type: 'text' })
  company_role: CompanyRole;
}
