import {
  IsString,
  IsOptional,
  IsISO8601,
  MinLength,
  MaxLength,
} from 'class-validator';

export class UpdateEventDto {
  @IsString()
  @IsOptional()
  @MinLength(3)
  @MaxLength(255)
  title?: string;

  @IsString()
  @IsOptional()
  @MinLength(10)
  description?: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  location?: string;

  @IsISO8601()
  @IsOptional()
  eventDate?: string;

  @IsString()
  @IsOptional()
  imageUrl?: string;
}
