import { IsString, IsEmail, IsEnum, IsOptional, IsDateString, IsBoolean } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  password!: string;

  @IsEnum(['admin', 'doctor', 'patient'])
  role!: 'admin' | 'doctor' | 'patient';

  @IsString()
  gender!: string;

  @IsDateString()
  dateOfBirth!: Date;

  @IsString()
  phone!: string;

  @IsOptional()
  @IsString()
  specialization?: string;

  @IsBoolean()
  isActive!: boolean;
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  password?: string;

  @IsOptional()
  @IsEnum(['admin', 'doctor', 'patient'])
  role?: 'admin' | 'doctor' | 'patient';

  @IsOptional()
  @IsString()
  gender?: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: Date;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  specialization?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateUserPasswordDto {
  @IsString()
  currentPassword!: string;
  @IsString()
  newPassword!: string;
  @IsString()
  confirmPassword!: string;
}
