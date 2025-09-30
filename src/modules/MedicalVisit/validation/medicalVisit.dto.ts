import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMedicalVisitDto {
  @IsMongoId()
  patient!: string;

  @IsMongoId()
  doctor!: string;

  @IsString()
  @IsNotEmpty()
  complaint!: string;

  @IsString()
  @IsNotEmpty()
  diagnosis!: string;

  @IsString()
  @IsNotEmpty()
  notes!: string;
}

export class UpdateMedicalVisitDto {
  @IsOptional()
  @IsMongoId()
  patient?: string;

  @IsOptional()
  @IsMongoId()
  doctor?: string;

  @IsOptional()
  @IsString()
  complaint?: string;

  @IsOptional()
  @IsString()
  diagnosis?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
