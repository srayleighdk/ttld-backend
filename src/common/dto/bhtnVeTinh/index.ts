import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { SearchBaseDto } from '../common.dto';

export class SearchVeTinhDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;
}

export class CreateVeTinhDto {
  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  parentId: string | null;

  @ApiProperty({ required: true })
  name: string;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  code: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  orders: number | null;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  status: boolean;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  portalId: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idTinhThanhPho: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  address: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  phoneNumber: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  email: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idDonvi: string | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idHuyen: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  idXa: number | null;
}

export class EditVeTinhDto extends CreateVeTinhDto {
  @ApiProperty({ required: true })
  id: string;
}
