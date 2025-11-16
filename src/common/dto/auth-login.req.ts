import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AuthLoginReq {
  @IsNotEmpty()
  @ApiProperty()
  userName: string;

  @IsNotEmpty()
  @ApiProperty()
  password: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  userType: string;
}
export class AuthDKyReq {
  @IsNotEmpty()
  @ApiProperty({ maxLength: 50, description: 'User Name' })
  userName: string;

  @IsString()
  @ApiProperty({ nullable: true, maxLength: 50 })
  email: string;

  @IsString()
  @ApiProperty({ nullable: true, maxLength: 250 })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ maxLength: 50 })
  password: string;
}
export class AuthDKyNTDReq {
  @IsNotEmpty()
  @ApiProperty({ maxLength: 50 })
  userName: string;

  @IsNotEmpty()
  @ApiProperty({ maxLength: 20 })
  maSoThue: string;

  @IsString()
  @ApiProperty({ nullable: true, maxLength: 50 })
  email: string;

  @IsString()
  @ApiProperty({ nullable: true, maxLength: 250 })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ maxLength: 50 })
  password: string;
}
export class ForgotPasswordReq {
  @IsNotEmpty()
  @ApiProperty()
  userNameOrEmail: string;
}
export class ResetPasswordReq {
  @IsNotEmpty()
  @ApiProperty()
  token: string;

  @IsNotEmpty()
  @ApiProperty()
  newPassword: string;

  @IsOptional()
  @ApiProperty({ required: false, nullable: true })
  userType: string;
}
