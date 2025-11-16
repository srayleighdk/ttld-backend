import { ApiProperty } from '@nestjs/swagger';
// import { Type } from 'class-transformer';
import {
  IsOptional,
  IsNumber,
  IsBoolean,
  IsString,
  IsNotEmpty,
} from 'class-validator';
import { SearchBaseDto } from './common.dto';

export class GetChinhSachLuongDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  search?: string;
}

export class GetDetailChinhSachLuongDto {
  @ApiProperty({ required: true })
  @IsNumber()
  Id: number;
}

export class CreateChinhSachLuongDto {
  // @IsNumber()
  // @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  // Id: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ten: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  vung: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  salaryMin: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  nldBhxh: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  nldBhyt: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  nldBhtn: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  dnBhxh: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  dnBhyt: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, default: 0 })
  dnBhtn: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnThaisan: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnTnld: number;

  // @IsOptional()
  // @IsBoolean()
  // @ApiProperty({ required: false, default: false })
  // status: boolean;
  //
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: false, maxLength: 50 })
  // createdBy: string;
  //
  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: false, maxLength: 50 })
  // modifiredBy: string;
}

export class EditChinhSachLuongDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  ten?: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  vung?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  salaryMin?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  nldBhxh?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  nldBhyt?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  nldBhtn?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnBhxh?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnBhyt?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnBhtn?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnThaisan?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false })
  dnTnld?: number;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  status?: boolean;

  // @IsOptional()
  // @IsString()
  // @ApiProperty({ required: false, maxLength: 50 })
  // modifiredBy?: string;
}

export class ExportChinhSachLuongIdDto {
  @IsOptional()
  @ApiProperty({ required: true })
  Id: number;
}
