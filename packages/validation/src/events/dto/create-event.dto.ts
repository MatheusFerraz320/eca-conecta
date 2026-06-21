import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsISO8601,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(255)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  description!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  location!: string;

  @IsISO8601()
  eventDate!: string;

  @IsString()
  @IsOptional()
  imageUrl?: string;
}
