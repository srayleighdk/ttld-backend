import {
  Controller,
  Get,
  Req,
  // Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
// import { GetMenuAdminDto } from 'src/common/dto/menuAdmin.dto';
import { MenuServices } from 'src/service/menu.service';

@Controller('Menu')
@ApiTags('Menu')
@ApiBearerAuth()
export class MenuController {
  constructor(private readonly menuService: MenuServices) {}

  @Get('admin')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh sách Menu Admin' })
  async GetMenuAdmin(): Promise<any> {
    return await this.menuService.GetMenuAdmin();
  }

  @Get('application')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Danh mục dữ liệu' })
  async GetMenuApplication(@Req() req: Request): Promise<any> {
    const Author = (req as any)?.user;
    return await this.menuService.GetMenuApplication(Author);
  }
}
