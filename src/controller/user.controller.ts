import {
  Controller,
  Get,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Post,
  Body,
  Param,
  Req,
  Put,
  Delete,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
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
  // GetDetailDto,
  GetMenuPermissionDto,
  GetUserDto,
  GetUserGroupDto,
  GetUserPermissionDto,
} from 'src/common/dto/user.dto';
import { filterStringFields } from 'src/common/utils';
import { Cookies } from 'src/middleware/cookies.decorator';
import { UserService } from 'src/service/user.service';

@Controller('user')
@ApiTags('User')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('all')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh sách người dùng' })
  async GetAll(@Query() model: GetUserDto): Promise<any> {
    model.Validation();
    return await this.userService.GetAllUser(model);
  }
  @Get('manv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Ma nhan vien' })
  async GetEmployeeCode(): Promise<any> {
    return await this.userService.GetEmployeeCode();
  }

  @Post('')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Thêm người dùng mới' })
  async CreateUser(
    @Body() model: CreateUserDto,
    @Req() req: Request,
  ): Promise<any> {
    const filteredModel = filterStringFields(model);
    const Author = (req as any)?.user;
    return await this.userService.CreateUser(filteredModel, Author);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh sửa thông tin người dùng' })
  async EditUser(
    @Param('id') id: string,
    @Body() body: EditUserDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.userService.EditUser(id, filteredModel);
  }

  @Post('password')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh sửa mật khẩu người dùng' })
  async EditUserPassword(
    @Body() body: EditUserPasswordDto,
    @Cookies('token') token: string,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user || token;
    if (!Author) {
      throw new UnauthorizedException('Token is missing');
    }

    const filteredModel = filterStringFields(body);
    return await this.userService.UpdatePassword(Author, filteredModel);
  }

  @Post('user-password')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Phan Quyen - Chỉnh sửa mật khẩu người dùng' })
  async EditPasswordUser(
    @Body() body: EditPasswordUserDto,
    @Cookies('token') token: string,
    @Req() req: Request,
  ): Promise<any> {
    const Author = (req as any)?.user || token;
    if (!Author) {
      throw new UnauthorizedException('Token is missing');
    }

    const filteredModel = filterStringFields(body);
    return await this.userService.UpdatePasswordUser(Author, filteredModel);
  }

  @Delete('')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Xoá người dùng' })
  async DeleteUser(@Query() model: DeleteUserDto): Promise<any> {
    return await this.userService.DeleteUser(model);
  }

  @Get('')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Thông tin người dùng',
    description: 'type NTV: id = id ung vien , type NTD: id = id doanh nghiep',
  })
  async GetDetail(@Query('id') id: string): Promise<any> {
    return await this.userService.GetUserDetail(id);
  }
  // User Group Manager
  @Get('group')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Quản trị người dùng' })
  async GetUserGroup(@Query() model: GetUserGroupDto): Promise<any> {
    return await this.userService.GetUserGroup(model);
  }

  @Post('group')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Thêm nhóm người dùng' })
  async CreateUserGroup(@Body() body: CreateUserGroupDto): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.userService.CreateUserGroup(filteredModel);
  }

  @Put('group/:id')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh sửa nhóm người dùng' })
  async EditUserGroup(
    @Param('id') id: string,
    @Body() body: EditUserGroupDto,
  ): Promise<any> {
    const filteredModel = filterStringFields(body);
    return await this.userService.EditUserGroup(id, filteredModel);
  }

  @Delete('group')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh sửa nhóm người dùng' })
  async DeleteUserGroup(@Query('id') id: string): Promise<any> {
    return await this.userService.DeleteUserGroup(id);
  }
  // User Group Manager
  @Get('group-roles')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Phân quyền menu',
    description: 'type = 1 : lọc Status = 0',
  })
  async GetUserGroupApplication(
    @Query() model: GetMenuPermissionDto,
  ): Promise<any> {
    //  async GetUserGroupApplication(@Query() model: GetUserGroupDto): Promise<any> {
    return await this.userService.GetUserGroupApplication(model);
  }

  @Post('group-roles')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh Phân quyền menu' })
  async EditUserGroupApplication(
    @Body() body: EditMenuPermissionDto,
    @Req() req: Request,
  ): Promise<any> {
    const filteredModel = filterStringFields(body);
    const Author = (req as any)?.user;
    return await this.userService.EditUserGroupApplication(
      Author,
      filteredModel,
    );
  }

  @Get('user-roles')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Phân quyền user',
  })
  async GetUserApplication(@Query() model: GetUserPermissionDto): Promise<any> {
    //  async GetUserGroupApplication(@Query() model: GetUserGroupDto): Promise<any> {
    return await this.userService.GetUserPermissionApplication(model);
  }

  @Post('user-roles')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh Phân quyền menu' })
  async EditUserPermissionApplication(
    @Body() body: EditMenuPermissionDto,
    @Req() req: Request,
  ): Promise<any> {
    const filteredModel = filterStringFields(body);
    const Author = (req as any)?.user;
    return await this.userService.EditUserPermissionApplication(
      Author,
      filteredModel,
    );
  }

  @Get('edit-menuweb')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: 'Edit Show menuweb',
  })
  async getMenuWeb(): Promise<any> {
    //  async GetUserGroupApplication(@Query() model: GetUserGroupDto): Promise<any> {
    return await this.userService.getMenuWeb();
  }

  @Post('edit-menuweb')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Chỉnh menu' })
  async EditMenuWeb(@Body() body: EditMenuWebDto): Promise<any> {
    return await this.userService.editMenuWeb(body);
  }
}
