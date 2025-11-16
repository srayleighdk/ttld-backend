import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UnitOfWork } from 'src/provider/unitOfWork';
import {
  GetBhtnKhoadaotaoDto,
  CreateBhtnKhoadaotaoDto,
  UpdateBhtnKhoadaotaoDto,
} from 'src/common/dto/bhtnKhoadaotao.dto';
import { BhtnKhoadaotao } from 'src/entity/sql/BhtnKhoadaotao.entity';

@Injectable()
export class BhtnKhoadaotaoService {
  constructor(private readonly uow: UnitOfWork) {}

  /**
   * Get list of BHTN training courses
   */
  async getBhtnKhoadaotaoList(
    model: GetBhtnKhoadaotaoDto,
  ): Promise<any> {
    try {
      let query = this.uow
        .BhtnKhoadaotaoRepo()
        .getAll()
        .where((x) => x.isDeleted)
        .equal(false)
        .orderBy((x) => x.displayOrder);

      // Filter by training institution
      if (model.idcosodaotao) {
        query = query
          .isolatedAnd((x) => x.and((x) => x.idcosodaotao).equal(model.idcosodaotao));
      }

      // Filter by status
      if (model.status !== undefined && model.status !== null) {
        query = query
          .isolatedAnd((x) => x.and((x) => x.status).equal(model.status));
      }

      const data = await query;
      const total = await query.count();

      return {
        data,
        total,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: `Error fetching BHTN courses: ${error.message}`,
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: true,
          success: false,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Get single BHTN course by ID
   */
  async getBhtnKhoadaotaoById(id: number): Promise<any> {
    try {
      const data = await this.uow
        .BhtnKhoadaotaoRepo()
        .getOne()
        .where((x) => x.idKhoadaotao)
        .equal(id)
        .and((x) => x.isDeleted)
        .equal(false);

      if (!data) {
        throw new HttpException(
          {
            message: 'Khóa đào tạo không tồn tại!',
            status: HttpStatus.NOT_FOUND,
            error: true,
            success: false,
          },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        data,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error fetching course',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Create new BHTN course
   */
  async createBhtnKhoadaotao(body: CreateBhtnKhoadaotaoDto): Promise<any> {
    try {
      const entity = new BhtnKhoadaotao();
      Object.assign(entity, body);
      entity.isDeleted = false;
      entity.updated = new Date();

      if (!entity.displayOrder) {
        const maxOrder = await this.uow
          .BhtnKhoadaotaoRepo()
          .getAll()
          .orderBy((x) => x.displayOrder);
        const largestValue = maxOrder?.reduce(
          (max, e) => Math.max(max, e.displayOrder || 0),
          0,
        );
        entity.displayOrder = largestValue + 1;
      }

      const result = await this.uow.BhtnKhoadaotaoRepo().create(entity);

      return {
        data: result,
        status: HttpStatus.OK,
        message: 'Thêm khóa đào tạo thành công!',
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: `Error creating course: ${error.message}`,
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: true,
          success: false,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Update BHTN course
   */
  async updateBhtnKhoadaotao(
    id: number,
    body: UpdateBhtnKhoadaotaoDto,
  ): Promise<any> {
    try {
      const entity = await this.uow
        .BhtnKhoadaotaoRepo()
        .getOne()
        .where((x) => x.idKhoadaotao)
        .equal(id)
        .and((x) => x.isDeleted)
        .equal(false);

      if (!entity) {
        throw new HttpException(
          {
            message: 'Khóa đào tạo không tồn tại!',
            status: HttpStatus.NOT_FOUND,
            error: true,
            success: false,
          },
          HttpStatus.NOT_FOUND,
        );
      }

      Object.assign(entity, body);
      entity.updated = new Date();

      await this.uow.BhtnKhoadaotaoRepo().update(entity);

      return {
        data: entity,
        status: HttpStatus.OK,
        message: 'Cập nhật khóa đào tạo thành công!',
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error updating course',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Delete BHTN course (soft delete)
   */
  async deleteBhtnKhoadaotao(id: number): Promise<any> {
    try {
      const entity = await this.uow
        .BhtnKhoadaotaoRepo()
        .getOne()
        .where((x) => x.idKhoadaotao)
        .equal(id)
        .and((x) => x.isDeleted)
        .equal(false);

      if (!entity) {
        throw new HttpException(
          {
            message: 'Khóa đào tạo không tồn tại!',
            status: HttpStatus.NOT_FOUND,
            error: true,
            success: false,
          },
          HttpStatus.NOT_FOUND,
        );
      }

      // Soft delete
      entity.isDeleted = true;
      entity.updated = new Date();
      await this.uow.BhtnKhoadaotaoRepo().update(entity);

      return {
        status: HttpStatus.OK,
        message: 'Xóa khóa đào tạo thành công!',
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error deleting course',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
