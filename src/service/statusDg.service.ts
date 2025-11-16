import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Injectable()
export class StatusDgService {
  constructor(private readonly uow: UnitOfWork) {}

  async getStatusDgs(): Promise<any> {
    try {
      const res = await this.uow.TbStatusDgRepo().getAll();
      return { data: res };
    } catch (err) {
      throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
