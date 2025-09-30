import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePrescriptionDto {
  @IsMongoId()
  visit!: string;

  @IsString()
  @IsNotEmpty()
  medicationName!: string;

  @IsString()
  @IsNotEmpty()
  dosage!: string;

  @IsString()
  @IsNotEmpty()
  duration!: string;
}
export class UpdatePrescriptionDto {
  @IsMongoId()
  @IsOptional()
  visit?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  medicationName?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  dosage?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  duration?: string;
}
