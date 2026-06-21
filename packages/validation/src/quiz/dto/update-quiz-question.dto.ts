import { IsString, IsOptional, MinLength } from 'class-validator';

export class UpdateQuizQuestionDto {
  @IsString()
  @IsOptional()
  @MinLength(5)
  question?: string;

  @IsString()
  @IsOptional()
  @MinLength(5)
  explanation?: string;
}
