import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Query,
  Req,
  Put,
  Delete,
  UseInterceptors,
  UploadedFiles,
  Param,
  UploadedFile,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from 'src/common/auth/jwt-auth.guard';
import { createHosoUVDto, getHsUVDto } from 'src/common/dto/tblHoSoUngVien';
import { multerOptions } from 'src/common/fileUpload/multer';
import { filterStringFields } from 'src/common/utils';
import { HosoUvService } from 'src/service/tblHoSoUngVien/hoso-uv.service';

@Controller('nghiep-vu')
@ApiTags('Hồ Sơ Ứng Viên')
@ApiBearerAuth()
export class HosoUvController {
  constructor(private readonly hosoUvService: HosoUvService) {}

  @Get('hoso-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1. Hồ sơ ứng viên',
    description: 'filter = 0 -> chưa duyệt , filter = 1 đã duyệt',
  })
  async getHosoUv(@Query() model: getHsUVDto): Promise<any> {
    return await this.hosoUvService.getHosoUv(model);
  }

  @Get('hoso-uvid')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({
    summary: '1. Hồ sơ ứng viên by Id',
  })
  async getHosoUvbyId(@Query('id') id: string): Promise<any> {
    return await this.hosoUvService.getHosoUvbyId(id);
  }

  @Post('hoso-uv')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '1. Thêm Hồ sơ ứng viên' })
  @UsePipes(new ValidationPipe({ transform: true }))
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'avatar', maxCount: 1 },
        { name: 'CV', maxCount: 1 },
      ],
      multerOptions,
    ),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: createHosoUVDto })
  async createHosoUv(
    @Body() body: createHosoUVDto,
    @Req() req: Request,
    @UploadedFiles()
    files: {
      avatar?: Express.Multer.File[];
      CV?: Express.Multer.File[];
    },
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    const avatarFile = files?.avatar?.[0];
    const cvFile = files?.CV?.[0];
    return await this.hosoUvService.createHosoUv(
      filteredModel,
      Author,
      avatarFile,
      cvFile,
    );
  }

  @Put('hoso-uv')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: '1. Sửa Hồ sơ ứng viên' })
  @UsePipes(new ValidationPipe({ transform: true }))
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'avatar', maxCount: 1 },
        { name: 'CV', maxCount: 1 },
      ],
      multerOptions,
    ),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: createHosoUVDto })
  async editHosoUv(
    @Query('id') id: string,
    @Body() body: createHosoUVDto,
    @Req() req: Request,
    @UploadedFiles()
    files: {
      avatar?: Express.Multer.File[];
      CV?: Express.Multer.File[];
    },
  ): Promise<any> {
    const Author = (req as any)?.user;
    const filteredModel = filterStringFields(body);
    const avatarFile = files?.avatar?.[0];
    const cvFile = files?.CV?.[0];
    return await this.hosoUvService.editHosoUv(
      id,
      filteredModel,
      Author,
      avatarFile,
      cvFile,
    );
  }

  @Put('hoso-uv-img/:id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './public/avatars',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `uv-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
          return cb(
            new HttpException(
              'Only .jpg, .jpeg, .png files are allowed!',
              HttpStatus.BAD_REQUEST,
            ),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  @ApiOperation({ summary: 'Update image for Ứng viên' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  async updateUVImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ): Promise<any> {
    if (!file) {
      throw new Error('File upload failed');
    }
    const imagePath = `/public/avatars/${file.filename}`;
    const updatedUV = await this.hosoUvService.updateUVImage(id, imagePath);
    return {
      message: 'Image updated successfully',
      imagePath,
      uvId: updatedUV.id,
    };
  }

  @Delete('hoso-uv')
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: '1. Xoá Hồ sơ ứng viên' })
  async deleteHosoUv(@Query('id') id: string): Promise<any> {
    return await this.hosoUvService.deleteHosoUv(id);
  }
}
