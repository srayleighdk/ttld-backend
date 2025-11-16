import { Module } from '@nestjs/common';
import { NguyenNhanThatNghiepController } from 'src/controller/nguyenNhanThatNghiep.controller';
import { NguyenNhanThatNghiepService } from 'src/service/nguyenNhanThatNghiep.service';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Module({
  controllers: [NguyenNhanThatNghiepController],
  providers: [NguyenNhanThatNghiepService, UnitOfWork],
  exports: [NguyenNhanThatNghiepService],
})
export class NguyenNhanThatNghiepModule {}
