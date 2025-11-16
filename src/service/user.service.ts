// import { ActiveStatusEnum } from 'src/common/enum/common.enum';
// import { GeneratePasswdClass } from 'src/common/utils';
// import { config } from 'src/config';
// import { hashSync } from 'bcryptjs';
import {
  CreateUserDto,
  CreateUserGroupDto,
  DeleteUserDto,
  EditMenuPermissionDto,
  EditMenuWebDto,
  EditPasswordUserDto,
  EditUserDto,
  EditUserGroupDto,
  EditUserPasswordDto,
  GetMenuPermissionDto,
  // CreateUserDto,
  // EditUserDto,
  GetUserDto,
  GetUserGroupDto,
  GetUserPermissionDto,
} from 'src/common/dto/user.dto';
import {
  Injectable,
  HttpException,
  HttpStatus,
  // Param,
  NotFoundException,
  // UnauthorizedException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { logger } from 'src/logger';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { TbUser } from 'src/entity/sql/TbUser.entity';
import { TbUserGroup } from 'src/entity/sql/TbUserGroup.entity';
import { AuthService } from './auth.service';
// import { JwtService } from '@nestjs/jwt';
// import { config } from 'src/config';
import { MenuServices } from './menu.service';
// import { TbMenuApplication } from 'src/entity/sql/TbMenuApplication.entity';
import { flattenMenu, groupAndSortMenu } from 'src/utils/common.utils';
import { TbUserGroupApplication } from 'src/entity/sql/TbUserGroupApplication.entity';
import { EncryptionService } from './encrypt.service';
import { TbUserPermission } from 'src/entity/sql/TbUserPermission.entity';

@Injectable()
export class UserService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authServices: AuthService,
    // private readonly menuServices: MenuServices,
    private readonly encryptionService: EncryptionService,
  ) {}

  async GetAllUser(model: GetUserDto): Promise<any> {
    let query = this.uow
      .TbUserRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    let totalQuery = await query.count();
    // .where((u) => u.status)
    // .equal(1);
    const { search, limit, page, groupId } = model;
    let offset = (page - 1) * limit || 0;
    if (search !== undefined && search !== null && search !== '') {
      query = query.isolatedAnd((q) =>
        q
          .where((u) => u.name)
          .contains(search)
          .or((u) => u.userName)
          .contains(search),
      );
    }
    if (groupId) {
      query = query.isolatedAnd((q) =>
        q.where((u) => u.idUserGroup).equal(groupId),
      );
    }
    const total = await query.count();
    const pages = Math.ceil(total / limit);
    const data: TbUser[] = await query.skip(offset).take(limit);
    const updatedData: any = data?.map((user) => {
      const updatedUser = {
        ...user,
        birthday: user.birdthday,
      };
      delete updatedUser.birdthday;
      return updatedUser;
    });
    return { data: updatedData, total, totalQuery, pages, page, limit };
  }

  async GetEmployeeCode(): Promise<any> {
    let users = await this.uow.TbtbDmnhanvienRepo().getAll();
    const transformedData = users.map((item) => ({
      manv: item.manv,
      name: `${item.holot} ${item.ten}`,
    }));
    return { data: transformedData };
  }

  async CreateUser(model: CreateUserDto, Author: any): Promise<any> {
    const user: TbUser = new TbUser();
    const _author = await this.authServices.GetDetailUser(Author.user_id);
    model = {
      ...model,
      createdBy: _author.userName,
      modifiredBy: _author.userName,
    };
    Object.assign(user, model);
    user.password = this.encryptionService.decrypt(
      process.env.ENCRYPT_SECRET_KEY,
      model.password,
    );
    if (!user.idUserGroup) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          message: `Lỗi khi thêm người dùng: Thiếu Group ID`,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    if (user.userName && user.email && user.password && user.name) {
      let _user = await this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.userName)
        .equal(user.userName);
      if (_user) {
        throw new HttpException(
          ErrorConstant.USER_ALREADY_EXIST,
          HttpStatus.CONFLICT,
        );
      }
      try {
        await this.uow.TbUserRepo().create(user);
        return {
          message: 'Thêm người dùng thành công',
          status: HttpStatus.OK,
          user: user,
        };
      } catch (err) {
        throw new HttpException(
          {
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            message: `Lỗi khi thêm người dùng: ${err.message}`,
          },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    } else {
      throw new HttpException(
        ErrorConstant.FIELD_IS_REQUIRED,
        HttpStatus.CONFLICT,
      );
    }
  }

  async GetUserDetail(idUser: string): Promise<any> {
    try {
      let _entity: TbUser = await this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.idUser)
        .equal(idUser)
        .catch((e) => {
          throw e;
        });
      if (!_entity)
        throw new HttpException(
          ErrorConstant.USER_NOT_FOUND,
          HttpStatus.NOT_FOUND,
        );
      if (!_entity.idUserGroup)
        throw new HttpException(
          ErrorConstant.GROUP_NOT_FOUND,
          HttpStatus.CONFLICT,
        );
      let _userGroup: TbUserGroup = await this.uow
        .TbUserGroupRepo()
        .getOne()
        .where((x) => x.idUserGroup)
        .equal(_entity.idUserGroup)
        .catch((err) => {
          throw err;
        });
      const { idUserGroup, ...rest } = _entity;
      const combinedUser = {
        idUser,
        idUserGroup,
        userGroupName: _userGroup.name,
        userGroupDescription: _userGroup.description,
        ...rest,
      };
      return {
        data: combinedUser,
      };
    } catch (error) {
      logger.error(error);
      throw error;
    }
  }

  async EditUser(
    idUser: string,
    {
      name,
      userName,
      address,
      birdthday,
      displayOrder,
      duyetbientap,
      duyetcapphong,
      duyetchuyentin,
      duyetgiamdoc,
      email,
      idCapduyet,
      idUserGroup,
      isAdmin,
      manv,
      password,
      phone,
      status,
    }: EditUserDto,
  ): Promise<any> {
    let _user: TbUser = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.idUser)
      .equal(idUser);

    if (!_user) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    if (userName && userName !== _user.userName) {
      let _checkUserName = await this.uow
        .TbUserRepo()
        .getAll()
        .where((x) => x.userName)
        .equal(userName)
        .catch((err) => {
          throw err;
        });
      if (_checkUserName?.length > 0) {
        throw new HttpException(
          ErrorConstant.DUPPLICATE_ERROR,
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    Object.assign(_user, {
      name,
      userName,
      address,
      birdthday,
      displayOrder,
      duyetbientap,
      duyetcapphong,
      duyetchuyentin,
      duyetgiamdoc,
      email,
      password,
      idCapduyet,
      idUserGroup,
      isAdmin,
      manv,
      phone,
      status,
    });
    try {
      await this.uow.TbUserRepo().update(_user);
      return {
        message: 'Cập nhật người dùng thành công',
        status: HttpStatus.OK,
        data: _user,
      };
    } catch (error) {
      throw Error(error);
    }
  }

  async UpdatePassword(Author, body: EditUserPasswordDto): Promise<any> {
    const { oldPassword, password } = body;
    const _author = await this.authServices.GetDetailUser(Author.user_id);
    // cookiess
    // let payload;
    // try {
    //   payload = await this.jwtService.verifyAsync(token, {
    //     secret: config.AUTH.SECRET,
    //     maxAge: config.AUTH.EXPIRES_IN,
    //   });
    // } catch (error) {
    //   throw new UnauthorizedException('Token Invalid');
    // }
    // Lấy thông tin người dùng từ payload
    // const userId = payload.user_id;
    // -----------------------

    const userId = _author.idUser;
    // Tìm người dùng từ cơ sở dữ liệu
    const user = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.idUser)
      .equal(userId);
    if (!user) {
      throw new NotFoundException({
        status: HttpStatus.NOT_FOUND,
        error: true,
        success: false,
        message: 'Không tìm thấy người dùng',
      });
    }
    // Kiểm tra mật khẩu hiện tại
    const decryptedPassword = this.encryptionService.decrypt(
      process.env.ENCRYPT_SECRET_KEY,
      oldPassword,
    );
    if (decryptedPassword !== user.password) {
      throw new BadRequestException({
        status: HttpStatus.BAD_REQUEST,
        error: false,
        success: true,
        message: 'Mật khẩu hiện tại sai',
      });
    }
    // Cập nhật mật khẩu trong cơ sở dữ liệu
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      password,
    );
    user.password = encryptedPassword;
    await this.uow.TbUserRepo().update(user);
    return {
      message: 'Cập nhật mật khẩu thành công',
      status: HttpStatus.OK,
      error: false,
      success: true,
    };
  }

  async UpdatePasswordUser(Author, body: EditPasswordUserDto): Promise<any> {
    const { user, newPassword } = body;
    const _author = await this.authServices.GetDetailUser(Author.user_id);
    const _checkuSer = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.userName)
      .equal(user);
    if (!_checkuSer) {
      throw new NotFoundException({
        status: HttpStatus.NOT_FOUND,
        error: true,
        success: false,
        message: 'Không tìm thấy người dùng',
      });
    }
    // Cập nhật mật khẩu trong cơ sở dữ liệu
    const encryptedPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      newPassword,
    );
    _checkuSer.password = encryptedPassword;
    await this.uow.TbUserRepo().update(_checkuSer);
    return {
      message: `Đổi mật khẩu thành công, người chỉnh sửa : ${_author.userName}`,
      status: HttpStatus.OK,
      error: false,
      success: true,
    };
  }

  async DeleteUser(model: DeleteUserDto): Promise<any> {
    const { id, type } = model;
    let user;
    if (type === 'NTV') {
      user = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id)
        .catch((err) => {
          throw err;
        });
    } else if (type === 'NTD') {
      user = await this.uow
        .TblNhaTuyenDungRepo()
        .getOne()
        .where((x) => x.idDoanhNghiep)
        .equal(id)
        .catch((err) => {
          throw err;
        });
    } else {
      user = await this.uow
        .TbUserRepo()
        .getOne()
        .where((x) => x.idUser)
        .equal(id)
        .catch((err) => {
          throw err;
        });
    }

    if (!user) {
      throw new HttpException(
        ErrorConstant.USER_NOT_FOUND,
        HttpStatus.CONFLICT,
      );
    }
    try {
      await this.uow.TbUserRepo().delete(id);
      return {
        message: 'Xóa người dùng thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async GetUserGroup(model: GetUserGroupDto): Promise<any> {
    let query = this.uow
      .TbUserGroupRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);
    // .where((x) => x.status)
    // .equal(1);
    let totalQuery = await query.count();
    const { search, limit, page } = model;
    if (search !== null && search !== undefined && search !== '') {
      query = query.isolatedAnd((q) =>
        q
          .where((u) => u.name)
          .contains(search)
          .or((u) => u.description)
          .contains(search)
          .or((x) => x.idUserGroup)
          .contains(search),
      );
    }

    const total = await query.count();
    const pages = Math.ceil(total / limit);
    const data: TbUserGroup[] = await query
      .skip((page - 1) * limit)
      .take(limit);

    return { data, total, totalQuery, pages };
  }

  async EditUserGroup(id: string, body: EditUserGroupDto): Promise<any> {
    let _group = await this.uow
      .TbUserGroupRepo()
      .getOne()
      .where((x) => x.idUserGroup)
      .equal(id)
      .catch((err) => {
        throw err;
      });

    if (!_group) {
      throw new HttpException(
        ErrorConstant.GROUP_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    if (body.parentId) {
      let _entity = await this.uow
        .TbUserGroupRepo()
        .getAll()
        .where((x) => x.parentId)
        .equal(body.parentId);
      if (!_entity) {
        throw new HttpException(
          ErrorConstant.PARENT_GROUP_NOT_FOUND,
          HttpStatus.NOT_FOUND,
        );
      }
    }
    Object.assign(_group, body);
    try {
      await this.uow.TbUserGroupRepo().update(_group);
      return {
        message: 'Cập nhật nhóm người dùng thành công',
        status: HttpStatus.OK,
        id: id,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async CreateUserGroup(body: CreateUserGroupDto): Promise<any> {
    let _group = await this.uow
      .TbUserGroupRepo()
      .getOne()
      .where((x) => x.idUserGroup)
      .equal(body.idUserGroup)
      .catch((err) => {
        throw err;
      });
    if (_group) {
      throw new HttpException(
        ErrorConstant.GROUP_ALREADY_EXIST,
        HttpStatus.CONFLICT,
      );
    }
    if (body.parentId) {
      let _entity = await this.uow
        .TbUserGroupRepo()
        .getAll()
        .where((x) => x.parentId)
        .equal(body.parentId);
      if (!_entity) {
        throw new HttpException(
          ErrorConstant.GROUP_NOT_FOUND,
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    const newGroup: TbUserGroup = new TbUserGroup();
    Object.assign(newGroup, body);
    try {
      await this.uow.TbUserGroupRepo().create(newGroup);
      return {
        message: 'Thêm nhóm người dùng thành công',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async DeleteUserGroup(id: string): Promise<any> {
    const group = await this.uow
      .TbUserGroupRepo()
      .getOne()
      .where((x) => x.idUserGroup)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!group) {
      throw new HttpException(
        ErrorConstant.GROUP_NOT_FOUND,
        HttpStatus.CONFLICT,
      );
    }
    try {
      await this.uow.TbUserGroupRepo().delete(id);
      return {
        message: 'Xóa nhóm người dùng thành công',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async GetUserGroupApplication(model: GetMenuPermissionDto): Promise<any> {
    const { user, type } = model;

    let entity = this.uow
      .TbUserGroupApplicationRepo()
      .getAll()
      .include((x) => x.idUserGroup)
      .include((x) => x.idMenu)
      .where((x) => x.idUserGroup.idUserGroup)
      .equal(user);

    const executeRoles = [
      'executeSelect',
      'executeInsert',
      'executeUpdate',
      'executeDelete',
      'executeDuyet',
    ];
    if (type === 1) {
      entity = entity.and((x) => x.status).equal(0);
    }
    //  else if (type === 0) {
    //   entity = entity.and((x) => x.status).equal(1);
    // }
    // const docs: TbUserGroupApplication[] = await menu;
    // docs.forEach((menuItem) => {
    //   executeRoles.forEach((role) => {
    //     menuItem[role] = false;
    //   });
    // });
    const data = await entity;
    const filtered = data.map((item) => {
      const menuData = item.idMenu;
      console.log(menuData, 'menuData');
      menuData.status = item.status;
      executeRoles.forEach((role) => {
        menuData[role] = item[role];
      });

      return menuData;
    });
    // const isNotSetPermission = data
    //   // .filter((item) => executeRoles.some((role) => item[role]))
    //   .map((item) => {
    //     const menuData = item.idMenu;
    //     executeRoles.forEach((role) => {
    //       menuData[role] = item[role];
    //     });
    //     return menuData;
    //   });

    // const allMenuWithData = [
    //   ...isSetPermission,
    //   ...isNotSetPermission.map((menuItem) => ({
    //     ...menuItem,
    //     ...executeRoles.reduce((acc, role) => ({ ...acc, [role]: false }), {}),
    //   })),
    // ];
    return { data: groupAndSortMenu(filtered) };
  }

  async EditUserGroupApplication(
    author,
    body: EditMenuPermissionDto,
  ): Promise<any> {
    let { user, data } = body;
    const _author = await this.authServices.GetDetailUser(author.user_id);
    const output = flattenMenu(data);
    let updateArray = [];
    let userEntity = await this.uow
      .TbUserGroupRepo()
      .getOne()
      .where((x) => x.idUserGroup)
      .equal(user);
    if (!userEntity) {
      throw new HttpException('Error: User not found !', HttpStatus.NOT_FOUND);
    }
    const updatePromises = output.map(async (element) => {
      let update: any = await this.uow
        .TbUserGroupApplicationRepo()
        .getOne()
        .where((x) => x.idUserGroup.idUserGroup)
        .equal(user)
        .and((x) => x.idMenu)
        .equal(element.idMenu)
        .catch((err) => {
          throw new HttpException(`Error: ${err} !`, HttpStatus.BAD_REQUEST);
        });
      if (!update) {
        update = new TbUserGroupApplication();
      }
      update.executeSelect = element.executeSelect;
      update.executeInsert = element.executeInsert;
      update.executeUpdate = element.executeUpdate;
      update.executeDelete = element.executeDelete;
      update.executeDuyet = element.executeDuyet;
      update.status = element.status;
      update.modifiredDate = new Date();
      update.modifiredBy = _author.userName;
      update.idMenu = element.idMenu;
      update.idUserGroup = user.toUpperCase();
      updateArray.push(update);
      return update;
    });
    try {
      const updateObjects = await Promise.all(updatePromises);
      await this.uow.TbUserGroupApplicationRepo().upsert(updateObjects);
      console.log('All updates completed');
    } catch (error) {
      console.error('Error updating objects:', error);
    }
    return {
      message: 'Cập nhật thành công!',
      status: HttpStatus.OK,
      error: false,
      success: true,
      data: output,
    };
  }

  async GetUserPermissionApplication(
    model: GetUserPermissionDto,
  ): Promise<any> {
    const { user } = model;

    let entity = this.uow
      .tbUserPermissionRepo()
      .getAll()
      .include((x) => x.idMenu2)
      .where((x) => x.userName)
      .equal(user);

    const executeRoles = [
      'executeSelect',
      'executeInsert',
      'executeUpdate',
      'executeDelete',
      'executeDuyet',
    ];
    let data = await entity;
    if (data.length === 0) {
      // Lấy dữ liệu quyền từ Admin
      const adminData = await this.uow
        .tbUserPermissionRepo()
        .getAll()
        .include((x) => x.idMenu2)
        .where((x) => x.userName)
        .equal('admin');

      // Chuyển đổi dữ liệu admin thành dữ liệu cho user hiện tại
      data = adminData.map((item) => ({
        ...item,
        userName: user, // Thay thế userName
        ...Object.fromEntries(executeRoles.map((role) => [role, false])), // Đặt tất cả quyền thành false
      }));
    }
    const filtered = data.map((item) => {
      const menuData = item.idMenu2;
      executeRoles.forEach((role) => {
        menuData[role] = item[role];
      });

      return menuData;
    });
    // const isNotSetPermission = data
    //   // .filter((item) => executeRoles.some((role) => item[role]))
    //   .map((item) => {
    //     const menuData = item.idMenu;
    //     executeRoles.forEach((role) => {
    //       menuData[role] = item[role];
    //     });
    //     return menuData;
    //   });

    // const allMenuWithData = [
    //   ...isSetPermission,
    //   ...isNotSetPermission.map((menuItem) => ({
    //     ...menuItem,
    //     ...executeRoles.reduce((acc, role) => ({ ...acc, [role]: false }), {}),
    //   })),
    // ];
    return { data: groupAndSortMenu(filtered) };
  }

  async EditUserPermissionApplication(
    author,
    body: EditMenuPermissionDto,
  ): Promise<any> {
    let { user, data } = body;
    const _author = await this.authServices.GetDetailUser(author.user_id);
    const output = flattenMenu(data);

    // Check if user exists
    let userEntity = await this.uow
      .TbUserRepo()
      .getOne()
      .where((x) => x.userName)
      .equal(user);

    if (!userEntity) {
      throw new HttpException('Error: User not found!', HttpStatus.NOT_FOUND);
    }

    try {
      const updatePromises = output.map(async (element) => {
        let update = await this.uow
          .tbUserPermissionRepo()
          .getOne()
          .where((x) => x.userName)
          .equal(user)
          .and((x) => x.idMenu2)
          .equal(element.idMenu);

        if (!update) {
          // Create new record if not found
          update = new TbUserPermission();
          update.userName = user?.toLowerCase();
          update.idMenu = element.idMenu;
        }

        // Update fields
        update.executeSelect = element.executeSelect;
        update.executeInsert = element.executeInsert;
        update.executeUpdate = element.executeUpdate;
        update.executeDelete = element.executeDelete;
        update.executeDuyet = element.executeDuyet;

        return this.uow.tbUserPermissionRepo().upsert(update); // Save (insert/update)
      });

      await Promise.all(updatePromises);

      console.log('All updates completed');
    } catch (error) {
      throw new HttpException(
        `Error updating objects: ${error}`,
        HttpStatus.BAD_REQUEST,
      );
    }

    return {
      message: 'Cập nhật thành công!',
      status: HttpStatus.OK,
      error: false,
      success: true,
      data: output,
    };
  }
  // async EditUserGroup(id: string, body: EditUserDto): Promise<any> {
  //   const { name: name, groupIds: groupsIds } = body;
  //   try {
  //     let _entity = await this.uow
  //       .TbUserRepo()
  //       .getOne()
  //       .where((x) => x.id)
  //       .equal(id, { matchCase: true })
  //       .catch((e) => {
  //         throw e;
  //       });
  //     if (!_entity)
  //       throw new HttpException(
  //         ErrorConstant.USER_NOT_FOUND,
  //         HttpStatus.CONFLICT,
  //       );

  //     _entity.full_name = body.name;
  //     await this.uow.TbUserRepo().update(_entity);

  //     let _userGroup = await this.uow
  //       .SysUserGroupsRepo()
  //       .getAll()
  //       .where((x) => x.user_id)
  //       .equal(id, { matchCase: true })
  //       .catch((e) => {
  //         throw e;
  //       });
  //     let newUserArr = [];
  //     if (!_userGroup || _userGroup.length === 0) {
  //       for (let i = 0; i < groupsIds.length; i++) {
  //         let newUser = new SysUserGroups();
  //         newUser.user_id = id;
  //         newUser.group_id = groupsIds[i];
  //         await this.uow.SysUserGroupsRepo().create(newUser);
  //       }
  //     } else {
  //       this.uow.SysUserGroupsRepo().delete(_userGroup);
  //       for (let i = 0; i < groupsIds.length; i++) {
  //         let newUser = new SysUserGroups();
  //         newUser.user_id = id;
  //         newUser.group_id = body.groupIds[i];
  //         newUserArr.push(newUser);
  //       }
  //       await this.uow.SysUserGroupsRepo().create(newUserArr);
  //     }
  //     return true;
  //   } catch (error) {
  //     logger.error(error);
  //     throw error;
  //   }
  // }

  // async CreateUser(model: CreateUserDto): Promise<any> {
  //   const { email } = model;
  //   try {
  //     let _entity: SysUsers = await this.uow
  //       .TbUserRepo()
  //       .getOne()
  //       .where((x) => x.email)
  //       .equal(email)
  //       .catch((e) => {
  //         throw e;
  //       });
  //     if (_entity)
  //       throw new HttpException(
  //         ErrorConstant.USER_ALREADY_EXIST,
  //         HttpStatus.CONFLICT,
  //       );

  //     let newUser = new SysUsers();

  //     newUser.email = email;
  //     newUser.full_name = model.name;
  //     newUser.active = ActiveStatusEnum.Active;
  //     const genPassClass = new GeneratePasswdClass();
  //     const genPass = genPassClass.GeneratePassword();
  //     const newPass = hashSync(
  //       genPassClass.GeneratePassword(),
  //       Number(config.AUTH.SALT_ROUND),
  //     );
  //     newUser.password = newPass;

  //     await this.uow
  //       .TbUserRepo()
  //       .create(newUser)
  //       .catch((e) => {
  //         throw e;
  //       });
  //     logger.debug(`user created success: ${JSON.stringify(email)}`);

  //     return { genPass: genPass };
  //   } catch (error) {
  //     logger.error(error);
  //     throw error;
  //   }
  // }

  // async CreateUserGroups(id: string, groupIds: any): Promise<any> {
  //   try {
  //     // let _entity: SysUsers = await this.uow
  //     //   .TbUserRepo()
  //     //   .getOne()
  //     //   .where((x) => x.email)
  //     //   .equal(email)
  //     //   .catch((e) => {
  //     //     throw e;
  //     //   });
  //     // if (_entity)
  //     //   throw new HttpException(
  //     //     ErrorConstant.USER_ALREADY_EXIST,
  //     //     HttpStatus.CONFLICT,
  //     //   );

  //     let newUser = new SysUsers();

  //     // newUser.email = email;
  //     // newUser.full_name = model.name;
  //     // newUser.active = ActiveStatusEnum.Active;
  //     // const genPassClass = new GeneratePasswdClass();
  //     // const genPass = genPassClass.GeneratePassword();
  //     // const newPass = hashSync(
  //     //   genPassClass.GeneratePassword(),
  //     //   Number(config.AUTH.SALT_ROUND),
  //     // );
  //     // newUser.password = newPass;

  //     // await this.uow
  //     //   .TbUserRepo()
  //     //   .create(newUser)
  //     //   .catch((e) => {
  //     //     throw e;
  //     //   });
  //     // logger.debug(`user created success: ${JSON.stringify(email)}`);

  //     // return { genPass: genPass };
  //   } catch (error) {
  //     logger.error(error);
  //     throw error;
  //   }
  // }

  async getMenuWeb(): Promise<any> {
    const data = this.uow
      .TbMenuApplicationRepo()
      .createQueryBuilder('x')
      .select(['x.idMenu', 'x.description', 'x.parentId', 'x.showOnline']);
    const res = await data.getMany();
    return res;
  }

  async editMenuWeb(model: EditMenuWebDto): Promise<any> {
    try {
      // Find the menu item to update
      const menuItem = await this.uow
        .TbMenuApplicationRepo()
        .typeormRepository.findOne({
          where: { idMenu: model.idMenu },
        });

      if (!menuItem) {
        throw new NotFoundException('Menu item not found');
      }

      // Update only the showOnline field
      menuItem.showOnline = model.showOnline;
      menuItem.modifiredDate = new Date();
      menuItem.modifiredBy = 'SYSTEM'; // Or get current user from request

      // Save the changes
      await this.uow.TbMenuApplicationRepo().typeormRepository.save(menuItem);
      logger.info(
        `Updating menu ${model.idMenu} showOnline to ${model.showOnline}`,
      );

      return {
        success: true,
        message: 'Menu updated successfully',
        data: {
          idMenu: menuItem.idMenu,
          showOnline: menuItem.showOnline,
        },
      };
    } catch (error) {
      throw new InternalServerErrorException('Failed to update menu');
    }
  }
}
