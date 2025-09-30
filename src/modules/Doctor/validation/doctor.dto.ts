import { IsMongoId, IsNotEmpty, IsString, IsArray, IsOptional } from 'class-validator';

export class CreateDoctorDto {
  @IsMongoId()
  user!: string;

  @IsString()
  @IsNotEmpty()
  specialization!: string;

  @IsArray()
  @IsString({ each: true }) // Each element in the array must be string
  availableTimes!: string[]; // Example: ["Mon 10:00", "Wed 15:00"]
}
export class UpdateDoctorDto {
  @IsOptional()
  @IsMongoId()
  user?: string;

  @IsOptional()
  @IsString()
  specialization?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  availableTimes?: string[];
}
