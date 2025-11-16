import {
  Controller,
  Get,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { StatusDgService } from 'src/service/statusDg.service';

@Controller('common')
@ApiBearerAuth()
@ApiTags('Common - Status DG')
export class StatusDgController {
  constructor(private readonly statusDgService: StatusDgService) {}

  @Get('status-dg')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Get all Status DG (Mức độ ngoại ngữ)' })
  async getStatusDgs(): Promise<any> {
    return await this.statusDgService.getStatusDgs();
  }
}
