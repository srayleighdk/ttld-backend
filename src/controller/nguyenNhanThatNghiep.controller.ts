import { Controller, Get, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { NguyenNhanThatNghiepService } from 'src/service/nguyenNhanThatNghiep.service';

@Controller('common')
@ApiTags('Common - Nguyen Nhan That Nghiep')
@ApiBearerAuth()
export class NguyenNhanThatNghiepController {
  constructor(
    private readonly nguyenNhanThatNghiepService: NguyenNhanThatNghiepService,
  ) {}

  @Get('nguyen-nhan-tn')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Get all Nguyen Nhan That Nghiep' })
  async getNguyenNhanThatNghieps(): Promise<any> {
    return await this.nguyenNhanThatNghiepService.getNguyenNhanThatNghieps();
  }
}
