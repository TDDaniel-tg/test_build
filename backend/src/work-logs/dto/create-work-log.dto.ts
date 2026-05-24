import { IsNotEmpty, IsDateString, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateWorkLogDto {
  @IsNotEmpty()
  @IsDateString()
  date!: string;

  @IsNotEmpty()
  @IsNumber()
  workTypeId!: number;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  volume!: number;

  @IsNotEmpty()
  @IsString()
  unit!: string;

  @IsNotEmpty()
  @IsString()
  executorName!: string;
}
