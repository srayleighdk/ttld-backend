import { Module } from '@nestjs/common';
import { BhtnKhoadaotaoController } from 'src/controller/bhtnKhoadaotao.controller';
import { BhtnKhoadaotaoService } from 'src/service/bhtnKhoadaotao.service';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Module({
  controllers: [BhtnKhoadaotaoController],
  providers: [BhtnKhoadaotaoService, UnitOfWork],
  exports: [BhtnKhoadaotaoService],
})
export class BhtnKhoadaotaoModule {}
