import { Module } from '@nestjs/common';
import { StatusDgController } from 'src/controller/statusDg.controller';
import { StatusDgService } from 'src/service/statusDg.service';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Module({
  controllers: [StatusDgController],
  providers: [StatusDgService, UnitOfWork],
  exports: [StatusDgService],
})
export class StatusDgModule {}
