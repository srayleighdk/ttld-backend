import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { SearchBaseDto } from './common.dto';
import { Type } from 'class-transformer';
import { TbMenuApplication } from 'src/entity/sql/TbMenuApplication.entity';

export class GetUserDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;

  @ApiProperty({ required: false })
  @IsOptional()
  groupId: string;
}
export class GetUserGroupDto extends SearchBaseDto {
  @ApiProperty({ required: false })
  @IsOptional()
  search: string;
}
export class GetDetailDto {
  @ApiProperty({ required: true })
  @IsNotEmpty()
  id: string;
}

export enum StaffActionEnum {
  'ADD' = 'ADD',
  'REMOVE' = 'REMOVE',
}

export class EditUserPasswordDto {
  @ApiProperty({ required: true, maxLength: 128 })
  @IsNotEmpty()
  oldPassword: string;

  @ApiProperty({ required: true, maxLength: 128 })
  @IsNotEmpty()
  password: string;
}

export class EditPasswordUserDto {
  @ApiProperty({ required: true, nullable: false })
  @IsNotEmpty()
  user: string;

  @ApiProperty({ required: true, maxLength: 128 })
  @IsNotEmpty()
  newPassword: string;
}

export class UpdateDetailStoreDto {
  @ApiProperty({ required: true })
  @IsNotEmpty()
  store_id: string;

  @ApiProperty({ required: true, enum: StaffActionEnum })
  @IsNotEmpty()
  @IsEnum(StaffActionEnum)
  action: StaffActionEnum;
}

export class UpdateDetailGroupRoleDto {
  @ApiProperty({ required: true })
  @IsNotEmpty()
  groupRole_id: string;

  @ApiProperty({ required: true, enum: StaffActionEnum })
  @IsNotEmpty()
  @IsEnum(StaffActionEnum)
  action: StaffActionEnum;
}

export class UpdateStaffDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  readonly full_name: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  phone_number: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  birth_day: string;
}
export class DeleteUserDto {
  @IsOptional()
  @ApiProperty({ required: true })
  id: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  type: string;
}

export class CreateUserDto {
  @IsOptional()
  @ApiProperty({ required: true })
  idUserGroup: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  manv: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: true, maxLength: 50 })
  userName: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: true, maxLength: 128 })
  password: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  name: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  phone: string;

  @IsOptional()
  @ApiProperty({ required: true, nullable: false, maxLength: 150 })
  email: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 500 })
  address: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  birdthday: Date;

  @IsOptional()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false, maxLength: 50 })
  createdBy: string;

  @IsOptional()
  @ApiProperty({ required: false, maxLength: 50 })
  modifiredBy: string;

  @IsOptional()
  @ApiProperty({ required: false, maxLength: 50 })
  status: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  isAdmin: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetbientap: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetchuyentin: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetcapphong: boolean;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  duyetgiamdoc: boolean;

  @IsOptional()
  @ApiProperty({ required: false })
  idCapduyet: number;
}
export class EditUserDto {
  // @IsOptional()
  // @ApiProperty({ required: true })
  // idUser: string;

  @IsOptional()
  @ApiProperty({ required: false })
  idUserGroup: string;

  @IsOptional()
  @ApiProperty({ required: false })
  name: string;

  @IsOptional()
  @ApiProperty({ required: false, maxLength: 50 })
  userName: string;

  @IsOptional()
  @ApiProperty({ required: false })
  phone: string;

  @IsOptional()
  @ApiProperty({ required: false })
  email: string;

  @IsOptional()
  @ApiProperty({ required: false })
  address: string;

  @IsOptional()
  @ApiProperty({ required: false })
  birdthday: Date;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  isAdmin: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  status: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  duyetbientap: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  duyetchuyentin: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  duyetcapphong: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false })
  duyetgiamdoc: boolean;

  @IsOptional()
  @ApiProperty({ required: false })
  @IsInt()
  idCapduyet: number;

  @IsOptional()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false })
  manv: string;

  @IsOptional()
  @ApiProperty({ required: false })
  password: string;
}

export class EditUserGroupDto {
  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  parentId: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  name: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  description: string;

  @IsOptional()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  groupLevel: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  createdBy: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  modifiredDate: Date;

  @IsOptional()
  @ApiProperty({ required: false })
  status: boolean;
}

export class CreateUserGroupDto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: true })
  idUserGroup: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  parentId: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 100 })
  name: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 250 })
  description: string;

  @IsOptional()
  @ApiProperty({ required: false })
  displayOrder: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  groupLevel: number;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true, maxLength: 50 })
  createdBy: string;

  @IsOptional()
  @ApiProperty({ required: false })
  status: boolean;
}

export class ExportUsersIdDto {
  @IsOptional()
  @ApiProperty({ required: true, nullable: true })
  id: string;
}
export class GetMenuPermissionDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false })
  user: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ required: false, nullable: true })
  type: number;
}

export class GetUserPermissionDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false })
  user: string;
}

export class EditMenuPermissionDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ required: true, nullable: false })
  user: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TbMenuApplication)
  @ApiProperty({ type: [TbMenuApplication], required: true, nullable: false })
  data: TbMenuApplication[];
}

export class EditMenuWebDto {
  @ApiProperty({ nullable: true, required: false })
  @IsString()
  @IsNotEmpty()
  idMenu: string;

  @ApiProperty({ nullable: true, required: false })
  @IsBoolean()
  showOnline: boolean;
}
