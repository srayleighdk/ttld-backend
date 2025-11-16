import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { ErrorConstant } from 'src/common/constant/error.constant';
import {
  AuthDKyNTDReq,
  AuthDKyReq,
  AuthLoginReq,
  ForgotPasswordReq,
  ResetPasswordReq,
} from 'src/common/dto/auth-login.req';
import { filterStringFields } from 'src/common/utils';
import { logger } from 'src/logger';
import { AuthService } from 'src/service/auth.service';
// import { UserService } from 'src/service/user.service';
// import { RateLimiterMemory } from 'rate-limiter-flexible';

@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(
    private authService: AuthService, // private userService: UserService,
  ) {}

  @Post('/login')
  @ApiOperation({ summary: 'Đăng nhập LMARK' })
  public async login(@Body() body: AuthLoginReq, @Res() res: Response) {
    logger.info(`login request: ${JSON.stringify(body.userName)}`);
    const loginResult = await this.authService.Login(body);
    // const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('token', loginResult.token, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
      sameSite: 'none',
      path: '/',
    });
    return res.send(loginResult);
  }

  @Post('/logout')
  public async logout(@Res() res: Response) {
    res.clearCookie('token', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    });
    return res.send({ message: 'Logged out successfully!' });
  }

  // @Post('/regeneratePassword')
  // public async regeneratePassword() {
  //   const response = await this.authService.regeneratePasswordNTD();
  //   return response;
  // }

  // @Post('/login-tvl')
  // @ApiOperation({ summary: 'Đăng nhập tìm việc làm' })
  // public async loginNTV(@Body() body: AuthLoginReq, @Res() res: Response) {
  //   logger.info(`login request: ${JSON.stringify(body.userName)}`);
  //   const loginResult = await this.authService.loginNTV(body);
  //   // const isProduction = process.env.NODE_ENV === 'production';
  //   res.cookie('token', loginResult.token, {
  //     httpOnly: true,
  //     secure: true,
  //     maxAge: 1000 * 60 * 60 * 24 * 7,
  //     sameSite: 'none',
  //     path: '/',
  //   });
  //   return res.send(loginResult);
  // }

  // @Post('/login-ntd')
  // @ApiOperation({ summary: 'Đăng nhập Nhà tuyển dụng' })
  // public async loginNTD(@Body() body: AuthLoginReq, @Res() res: Response) {
  //   logger.info(`login request: ${JSON.stringify(body.userName)}`);
  //   const loginResult = await this.authService.loginNTD(body);
  //   // const isProduction = process.env.NODE_ENV === 'production';
  //   res.cookie('token', loginResult.token, {
  //     httpOnly: true,
  //     secure: true,
  //     maxAge: 1000 * 60 * 60 * 24 * 7,
  //     sameSite: 'none',
  //     path: '/',
  //   });
  //   return res.send(loginResult);
  // }

  // @Post('/login-xkld')
  // @ApiOperation({ summary: 'Đăng nhập xuất khẩu lao động' })
  // public async loginXKLD(@Body() body: AuthLoginReq, @Res() res: Response) {
  //   logger.info(`login request: ${JSON.stringify(body.userName)}`);
  //   const loginResult = await this.authService.loginXKLD(body);
  //   // const isProduction = process.env.NODE_ENV === 'production';
  //   res.cookie('token', loginResult.token, {
  //     httpOnly: true,
  //     secure: true,
  //     maxAge: 1000 * 60 * 60 * 24 * 7,
  //     sameSite: 'none',
  //     path: '/',
  //   });
  //   return res.send(loginResult);
  // }

  // @Post('register-DTN')
  // @ApiOperation({ summary: 'ĐĂNG KÝ THÔNG TIN HỌC NGHỀ' })
  // @ApiResponse({
  //   status: 201,
  //   description: 'The employee has been successfully created.',
  // })
  // @ApiResponse({
  //   status: HttpStatus.CONFLICT,
  //   description: ErrorConstant.USER_ALREADY_EXIST,
  // })
  // @ApiResponse({ status: 401, description: 'Unauthorized.' })
  // public async registerHN(@Body() body: AuthDKyReq, @Res() res: Response) {
  //   logger.info(`registerHN request: ${JSON.stringify(body.userName)}`);
  //   const filterBody = filterStringFields(body);
  //   await this.authService.RegisterHN(filterBody);
  //   return res.json({
  //     message: 'Đăng ký thành công !',
  //     success: true,
  //     error: false,
  //     status: HttpStatus.CREATED,
  //   });
  // }

  @Post('register-TVL')
  @ApiOperation({ summary: 'ĐĂNG KÝ TÌM VIỆC LÀM' })
  @ApiResponse({
    status: 201,
    description: 'The employee has been successfully created.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: ErrorConstant.USER_ALREADY_EXIST,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  public async registerTVL(@Body() body: AuthDKyReq, @Res() res: Response) {
    logger.info(`registerTVL request: ${JSON.stringify(body.userName)}`);
    const filterBody = filterStringFields(body);
    await this.authService.RegisterTVL(filterBody);
    return res.json({
      message: 'Đăng ký thành công !',
      success: true,
      error: false,
      status: HttpStatus.CREATED,
    });
  }

  @Post('register-XKLD')
  @ApiOperation({ summary: 'ĐĂNG KÝ XUẤT KHẨU LAO ĐỘNG' })
  @ApiResponse({
    status: 201,
    description: 'The employee has been successfully created.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: ErrorConstant.USER_ALREADY_EXIST,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  public async registerXKLD(@Body() body: AuthDKyReq, @Res() res: Response) {
    logger.info(`registerXKLD request: ${JSON.stringify(body.userName)}`);
    const filterBody = filterStringFields(body);
    await this.authService.RegisterXKLD(filterBody);
    return res.json({
      message: 'Đăng ký thành công !',
      success: true,
      error: false,
      status: HttpStatus.CREATED,
    });
  }

  @Post('register-NTD')
  @ApiOperation({ summary: 'ĐĂNG KÝ THÔNG TIN NHÀ TUYỂN DỤNG' })
  @ApiResponse({
    status: 201,
    description: 'The employee has been successfully created.',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: ErrorConstant.USER_ALREADY_EXIST,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  public async registerNTD(@Body() body: AuthDKyNTDReq, @Res() res: Response) {
    logger.info(`registerNTD request: ${JSON.stringify(body.userName)}`);
    const filterBody = filterStringFields(body);
    await this.authService.RegisterNTD(filterBody);
    return res.json({
      message: 'Đăng ký thành công !',
      success: true,
      error: false,
      status: HttpStatus.CREATED,
    });
  }

  @Post('/forgot-password')
  @ApiOperation({ summary: 'Quên mật khẩu' })
  public async forgotPassword(
    @Body() body: ForgotPasswordReq,
    @Res() res: Response,
  ) {
    const response = await this.authService.ForgotPassword(body);
    return res.send(response);
  }

  @Post('/reset-password')
  @ApiOperation({ summary: 'Đặt lại mật khẩu' })
  public async resetPassword(
    @Body() body: ResetPasswordReq,
    @Res() res: Response,
  ) {
    const response = await this.authService.resetPassword(body);
    return res.send(response);
  }
}
