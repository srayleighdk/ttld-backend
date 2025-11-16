import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsInt, IsString, IsBoolean } from 'class-validator';

export class GetBhtnKhoadaotaoDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  idcosodaotao?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  status?: boolean;
}

export class CreateBhtnKhoadaotaoDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  idcosodaotao?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: true })
  @IsString()
  idBhtn: string;

  @ApiProperty({ required: false })
  @IsOptional()
  hocphi?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  sothangdaotao?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  displayOrder?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  status?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  portalId?: number;
}

export class UpdateBhtnKhoadaotaoDto extends CreateBhtnKhoadaotaoDto {}
