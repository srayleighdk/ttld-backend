import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
// import { compareSync } from 'bcryptjs';
import { ErrorConstant } from 'src/common/constant/error.constant';
import {
  AuthDKyNTDReq,
  AuthDKyReq,
  AuthLoginReq,
  ForgotPasswordReq,
  ResetPasswordReq,
} from 'src/common/dto/auth-login.req';
import { UnitOfWork } from 'src/provider/unitOfWork';
import sendPasswordResetEmail from 'src/common/mailer';
import { HttpStatusCode } from 'axios';
// import { TblDKyDtn } from 'src/entity/sql/TblDKyDtn.entity';
import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { TblNhaTuyenDung } from 'src/entity/sql/TblNhaTuyenDung.entity';
import { authenConstants } from 'src/common/constant/authen.constant';
import { EncryptionService } from './encrypt.service';
// import { TblDKySgd } from 'src/entity/sql/TblDKySgd.entity';
import { TblDKyXkld } from 'src/entity/sql/TblDKyXkld.entity';
// import { logger } from 'src/logger';
// import { TbUser } from 'src/entity/sql/TbUser.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly encryptionService: EncryptionService,
    private readonly jwtService: JwtService,
  ) {}
  async Login(body: AuthLoginReq) {
    const { password, userName, userType } = body;
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    if (userType === 'NTV') {
      let userEntity = this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.uvUsername)
        .equal(userName)
        .and((x) => x.uvPassword)
        .equal(encryptedPassword);
      const checkUser = await userEntity;
      if (!checkUser) {
        throw new HttpException(
          ErrorConstant.USER_NOT_FOUND,
          HttpStatus.FORBIDDEN,
        );
      }
      const token = await this.jwtService
        .signAsync({
          user_id: checkUser.id,
          name: checkUser.uvHoten,
        })
        .catch((e) => {
          throw e;
        });
      return {
        id: checkUser.id,
        name: checkUser.uvUsername,
        isAdmin: false,
        userType: 'NTV',
        token,
        email: checkUser.uvEmail,
      };
    } else if (userType === 'NTD') {
      let userEntity = this.uow
        .TblNhaTuyenDungRepo()
        .getOne()
        .where((x) => x.username)
        .equal(userName)
        .and((x) => x.password)
        .equal(encryptedPassword);
      const checkUser = await userEntity;
      if (!checkUser) {
        throw new HttpException(
          ErrorConstant.USER_NOT_FOUND,
          HttpStatus.FORBIDDEN,
        );
      }
      const token = await this.jwtService
        .signAsync({
          user_id: checkUser.idDoanhNghiep,
          name: checkUser.ntdTen,
        })
        .catch((e) => {
          throw e;
        });
      return {
        id: checkUser.idDoanhNghiep,
        name: checkUser.username,
        isAdmin: false,
        userType: 'NTD',
        token,
        email: checkUser.ntdEmail,
      };
    } else {
      let userEntity = this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.userName)
        .equal(userName)
        .and((x) => x.password)
        .equal(encryptedPassword);
      const checkUser = await userEntity;
      const checkUserActive = await userEntity
        .and((x) => x.status)
        .equal(authenConstants.ACTIVE);
      if (!checkUser)
        throw new HttpException(
          ErrorConstant.USER_NOT_FOUND,
          HttpStatus.FORBIDDEN,
        );
      else if (!checkUserActive) {
        throw new HttpException(
          ErrorConstant.USER_NOT_ACTIVE,
          HttpStatus.FORBIDDEN,
        );
      } else {
        const token = await this.jwtService
          .signAsync({
            user_id: checkUserActive.idUser,
            name: checkUserActive.name,
          })
          .catch((e) => {
            throw e;
          });
        return {
          id: checkUserActive.idUser,
          name: checkUserActive.userName,
          isAdmin: checkUserActive.isAdmin,
          token,
          email: checkUser.email,
        };
      }
    }
  }

  async loginNTV(body: AuthLoginReq) {
    const { password, userName } = body;
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    let userEntity = this.uow
      .TblHoSoUngVienRepo()
      .getOne()
      .where((x) => x.uvUsername)
      .equal(userName)
      .and((x) => x.uvPassword)
      .equal(encryptedPassword);
    const checkUser = await userEntity;
    if (!checkUser) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.FORBIDDEN,
      );
    }
    const token = await this.jwtService
      .signAsync({
        user_id: checkUser.id,
        name: checkUser.uvHoten,
      })
      .catch((e) => {
        throw e;
      });
    return {
      id: checkUser.id,
      name: checkUser.uvUsername,
      isAdmin: false,
      Type: 'NTV',
      token,
    };
  }

  async loginXKLD(body: AuthLoginReq) {
    const { password, userName } = body;
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    let userEntity = this.uow
      .TblDKyXkldRepo()
      .getOne()
      .where((x) => x.dkxkldUsername)
      .equal(userName)
      .and((x) => x.dkxkldPassword)
      .equal(encryptedPassword);
    const checkUser = await userEntity;
    if (!checkUser) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.FORBIDDEN,
      );
    }
    const token = await this.jwtService
      .signAsync({
        user_id: checkUser.id,
        name: checkUser.dkxkldHoten,
      })
      .catch((e) => {
        throw e;
      });
    return {
      id: checkUser.id,
      name: checkUser.dkxkldUsername,
      isAdmin: false,
      TYPE: 'XKLD',
      token,
    };
  }

  async loginNTD(body: AuthLoginReq) {
    const { password, userName } = body;
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    let userEntity = this.uow
      .TblDKySgdRepo()
      .getOne()
      .where((x) => x.dksgdUsername)
      .equal(userName)
      .and((x) => x.dksgdPassword)
      .equal(encryptedPassword);
    const checkUser = await userEntity;
    if (!checkUser) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.FORBIDDEN,
      );
    }
    const token = await this.jwtService
      .signAsync({
        user_id: checkUser.id,
        name: checkUser.dksgdTen,
      })
      .catch((e) => {
        throw e;
      });
    return {
      id: checkUser.id,
      name: checkUser.dksgdUsername,
      isAdmin: false,
      TYPE: 'NTD',
      token,
    };
  }

  async RegisterTVL(body: AuthDKyReq) {
    const { email, name, password, userName } = body;
    let userEntity = await this.uow
      .TblHoSoUngVienRepo()
      .getOne()
      .where((x) => x.uvUsername)
      .equal(userName);
    if (userEntity)
      throw new HttpException(
        ErrorConstant.USER_ALREADY_EXIST,
        HttpStatus.CONFLICT,
      );
    const newUser: TblHoSoUngVien = new TblHoSoUngVien();
    newUser.uvHoten = name;
    newUser.uvEmail = email;
    newUser.uvUsername = userName;
    newUser.uvPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    try {
      const res = await this.uow.TblHoSoUngVienRepo().create(newUser);
      return res;
    } catch (error) {
      throw Error(`error while register TVL : ${error}`);
    }
  }

  // async RegisterHN(body: AuthDKyReq) {
  //   const { email, name, password, userName } = body;
  //   let userEntity = await this.uow
  //     .TblDKyHocngheRepo()
  //     .getOne()
  //     .where((x) => x.user)
  //     .equal(userName);
  //   if (userEntity)
  //     throw new HttpException(
  //       ErrorConstant.USER_ALREADY_EXIST,
  //       HttpStatus.CONFLICT,
  //     );
  //   const newUser: TblDKyDtn = new TblDKyDtn();
  //   // newUser.dkdtnHoten = name;
  //   // newUser.dkdtnEmail = email;
  //   // newUser.dkdtnUsername = userName;
  //   // newUser.dkdtnPassword = password;
  //   try {
  //     // await this.uow.TbDKyDtnRepo().create(newUser);
  //   } catch (error) {
  //     throw Error(`error while register DTN : ${error}`);
  //   }
  // }

  async RegisterNTD(body: AuthDKyNTDReq) {
    const { email, name, password, userName, maSoThue } = body;
    let userEntity = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.username)
      .equal(userName);
    if (userEntity)
      throw new HttpException(
        ErrorConstant.USER_ALREADY_EXIST,
        HttpStatus.CONFLICT,
      );
    const idGenerate = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .orderByDescending((x) => x.createdDate);
    const newId: number = parseInt(idGenerate.idDoanhNghiep, 10) + 1;
    const newUser: TblNhaTuyenDung = new TblNhaTuyenDung();
    newUser.ntdTen = name;
    newUser.ntdEmail = email;
    newUser.username = userName;
    newUser.ntdMadn = maSoThue;
    newUser.password = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    newUser.mst = maSoThue;
    newUser.idDoanhNghiep = String(newId);
    newUser.idStatus = 0;
    newUser.displayOrder = 0;
    try {
      await this.uow.TblNhaTuyenDungRepo().create(newUser);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // async regeneratePasswordNTD(): Promise<any> {
  //   const entities = await this.uow.TblNhaTuyenDungRepo().getAll();

  //   for (const entity of entities) {
  //     entity.password = this.encryptionService.encrypt(
  //       process.env.ENCRYPT_SECRET_KEY,
  //       entity.password,
  //     );
  //   }
  //   await this.uow.TblNhaTuyenDungRepo().update(entities);
  //   return { success: true, message: 'Passwords encrypted successfully' };
  // }

  async RegisterXKLD(body: AuthDKyReq) {
    const { email, name, password, userName } = body;
    let userEntity = await this.uow
      .TblDKyXkldRepo()
      .getOne()
      .where((x) => x.dkxkldUsername)
      .equal(userName);
    if (userEntity)
      throw new HttpException(
        ErrorConstant.USER_ALREADY_EXIST,
        HttpStatus.CONFLICT,
      );
    const newUser: TblDKyXkld = new TblDKyXkld();
    newUser.dkxkldHoten = name;
    newUser.dkxkldEmail = email;
    newUser.dkxkldUsername = userName;
    newUser.dkxkldPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    try {
      await this.uow.TblDKyXkldRepo().create(newUser);
    } catch (error) {
      throw Error(`error while register XKLD : ${error}`);
    }
  }

  async GetDetailUser(id: string): Promise<any> {
    let user: any = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.idUser)
      .equal(id);
    if (!user) {
      user = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id);
      if (!user) {
        user = await this.uow
          .TblNhaTuyenDungRepo()
          .getOne()
          .where((x) => x.idDoanhNghiep)
          .equal(id);
      }
    }

    return user;
  }

  private generateResetToken(userId: number): string {
    const options = { expiresIn: '1h' }; // Token có hiệu lực trong 1 giờ
    const secret = process.env.SECRET_KEY;
    const payload = { userId, options, secret };
    const token = this.jwtService.sign(payload);
    return token;
  }

  async ForgotPassword(body: ForgotPasswordReq): Promise<any> {
    let userType: string = '';
    let user: any = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.email)
      .equal(body.userNameOrEmail)
      .or((x) => x.userName)
      .equal(body.userNameOrEmail);
    userType = 'ADMIN';
    if (!user) {
      user = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.uvEmail)
        .equal(body.userNameOrEmail)
        .or((x) => x.uvUsername)
        .equal(body.userNameOrEmail);
      userType = 'NTV';
      if (!user) {
        user = await this.uow
          .TblNhaTuyenDungRepo()
          .getOne()
          .where((x) => x.ntdEmail)
          .equal(body.userNameOrEmail)
          .or((x) => x.username)
          .equal(body.userNameOrEmail);
        userType = 'NTD';
      }
      if (!user) {
        throw new HttpException(
          ErrorConstant.USER_NOT_FOUND,
          HttpStatus.FORBIDDEN,
        );
      }
    }
    const resetToken = this.generateResetToken(Number(user.idUser));
    try {
      const res = await sendPasswordResetEmail(
        user.email || user.ntdEmail || user.uvEmail,
        resetToken,
      );
      return {
        status: HttpStatusCode.Ok,
        message: `Email đã được gửi đến : ${
          user.email || user.ntdEmail || user.uvEmail
        }`,
        success: true,
        error: false,
        data: res,
        userType,
      };
    } catch (error) {
      throw new HttpException(
        `Error sending password reset email:${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async resetPassword(body: ResetPasswordReq): Promise<any> {
    const { token, newPassword, userType } = body;

    const decoded = this.jwtService.verify(token) as {
      userId: number;
    };
    let user: any;
    if (userType === 'NTV') {
      user = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.id)
        .equal(decoded.userId);

      user.uvPassword = this.encryptionService.encrypt(
        process.env.ENCRYPT_SECRET_KEY,
        newPassword,
      );
    } else if (userType === 'NTD') {
      user = await this.uow
        .TblNhaTuyenDungRepo()
        .getOne()
        .where((x) => x.idDoanhNghiep)
        .equal(decoded.userId);
      user.password = this.encryptionService.encrypt(
        process.env.ENCRYPT_SECRET_KEY,
        newPassword,
      );
    } else {
      user = await this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.idUser)
        .equal(decoded.userId);
      user.password = this.encryptionService.encrypt(
        process.env.ENCRYPT_SECRET_KEY,
        newPassword,
      );
    }
    if (!user) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.FORBIDDEN,
      );
    }
    try {
      if (userType === 'NTV') {
        await this.uow.TblHoSoUngVienRepo().update(user);
      } else if (userType === 'NTD') {
        await this.uow.TblNhaTuyenDungRepo().update(user);
      } else {
        await this.uow.TbUserRepo().update(user);
      }
      return {
        message: 'Thay đổi mật khẩu thành công !',
        status: HttpStatusCode.Ok,
        success: true,
        error: false,
        userType,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
