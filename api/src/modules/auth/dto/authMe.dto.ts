import { ApiProperty } from '@nestjs/swagger';
import type { Role } from '../type';

export class AuthMeResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ example: 'example@gmail.com' })
  email: string;

  @ApiProperty({ enum: ['CANDIDATE', 'RECRUITER', 'ADMIN'] })
  role: Role;

  @ApiProperty()
  created_at: Date;
}
