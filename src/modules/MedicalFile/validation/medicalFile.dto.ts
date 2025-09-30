import { IsMongoId, IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateMedicalFileDto {
  @IsMongoId()
  patient!: string;

  @IsMongoId()
  visit!: string;

  @IsString()
  @IsNotEmpty()
  
  fileUrl!: string;

  @IsString()
  @IsNotEmpty()
  fileType!: string; // pdf, image, etc
}

export class UpdateMedicalFileDto {
  @IsOptional()
  @IsMongoId()
  patient?: string;

  @IsOptional()
  @IsMongoId()
  visit?: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;

  @IsOptional()
  @IsString()
  fileType?: string;
}
