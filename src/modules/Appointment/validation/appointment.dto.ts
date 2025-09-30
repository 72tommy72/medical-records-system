import { IsDateString, IsEnum, IsMongoId, IsOptional, MinDate } from 'class-validator';

export class CreateAppointmentDto {
  @IsMongoId()
  patient!: string;

  @IsMongoId()
  doctor!: string;

  @IsDateString()
  @MinDate(new Date())
  date!: Date;

  @IsEnum(['scheduled', 'completed', 'cancelled'], {
    message: 'Status must be one of: scheduled, completed, cancelled',
  })
  status!: 'scheduled' | 'completed' | 'cancelled';
}
export class UpdateAppointmentDto {
  @IsOptional()
  @IsMongoId()
  patient?: string;

  @IsOptional()
  @IsMongoId()
  doctor?: string;

  @IsOptional()
  @IsDateString()
  date?: Date;

  @IsOptional()
  @IsEnum(['scheduled', 'completed', 'cancelled'])
  status?: 'scheduled' | 'completed' | 'cancelled';
}
