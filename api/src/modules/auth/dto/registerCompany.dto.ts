import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';
import { RegisterUserDto } from './registerUser.dto';

// data
export class RegisterCompanyDto extends RegisterUserDto {
  @ApiProperty({ example: 'Cty TNHH Example' })
  @IsNotEmpty()
  @IsString()
  company_name: string;

  @ApiProperty({ example: '2653928782' })
  @IsNotEmpty()
  @IsString()
  tax_code: string;

  @ApiProperty({ example: 'Name English' })
  @IsNotEmpty()
  @IsString()
  company_name_eng?: string;

  @ApiProperty({ example: 'Nguyen van a' })
  @IsNotEmpty()
  @IsString()
  recruiter_name: string;

  @ApiProperty({ example: '1' })
  @IsNotEmpty()
  @IsString()
  ward_id: string;

  @ApiProperty({ example: '0912345678' })
  @IsNotEmpty()
  @IsPhoneNumber('VN')
  recruiter_phone: string;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsString()
  website: string;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsString()
  address_detail?: string | null;
}

//============ response =================
export class RegisterCompanyRecruiterDto {
  @ApiProperty({ example: '1' })
  id: string;

  @ApiProperty({ example: 'Nguyen Van A' })
  name: string;

  @ApiProperty({ example: '0987654321' })
  phone: string;

  @ApiProperty({ example: 'OWNER' })
  company_role: string;
}

export class RegisterCompanyCompanyDto {
  @ApiProperty({ example: '1' })
  id: string;

  @ApiProperty({ example: 'Cty TNHH Example' })
  name: string;

  @ApiProperty({ example: '0912345678' })
  phone: string;
}

export class RegisterCompanyDataDto {
  @ApiProperty({ example: '2' })
  user_id: string;

  @ApiProperty({ example: 'company@example.com' })
  email: string;

  @ApiProperty({ example: false })
  email_verified: boolean;

  @ApiProperty({ type: () => RegisterCompanyRecruiterDto })
  recruiter: RegisterCompanyRecruiterDto;

  @ApiProperty({ type: () => RegisterCompanyCompanyDto })
  company: RegisterCompanyCompanyDto;
}

export class RegisterCompanyResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Register successfully' })
  message: string;

  @ApiProperty({ type: () => RegisterCompanyDataDto })
  data: RegisterCompanyDataDto;
}
