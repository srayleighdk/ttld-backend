import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Injectable()
export class NguyenNhanThatNghiepService {
  constructor(private readonly uow: UnitOfWork) {}

  async getNguyenNhanThatNghieps(): Promise<any> {
    try {
      const res = await this.uow
        .TbDmNguyenNhanThatNghiepRepo()
        .getAll()
        .orderBy((x) => x.order);

      return { data: res };
    } catch (err) {
      throw new HttpException(
        err.message,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
