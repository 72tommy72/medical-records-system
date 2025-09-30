// DTO
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @MinLength(6)
  password!: string;

  @IsEnum(['admin', 'doctor', 'patient'])
  role!: 'admin' | 'doctor' | 'patient';

  @IsOptional()
  gender?: string;

  @IsOptional()
  phone?: string;

  @IsOptional()
  dateOfBirth?: Date;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  password!: string;
}

export class SendForgetPasswordDto {
  @IsEmail()
  email!: string;
}

export class ResetPasswordDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(6, 6)
  code!: string;

  @IsString()
  password!: string;
}

export class UpdatePasswordDto {
  @IsString()
  @MinLength(6)
  currentPassword!: string;

  @IsString()
  @MinLength(6)
  newPassword!: string;
}

export class GetAccountDto {
  @IsOptional()
  @IsEmail()
  email?: string;
}
