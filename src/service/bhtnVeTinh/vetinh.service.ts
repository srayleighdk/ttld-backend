import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateVeTinhDto, EditVeTinhDto, SearchVeTinhDto } from 'src/common/dto/bhtnVeTinh';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { BhtnVeTinh } from 'src/entity/sql/BhtnVeTinh.entity';

@Injectable()
export class VeTinhService {
  constructor(private readonly uow: UnitOfWork) {}

  async getAll(model: SearchVeTinhDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.BhtnVeTinhRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();

      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.Name LIKE N'%${formattedSearch}%' OR x.Code LIKE N'%${formattedSearch}%'`);
      }

      // Filter only active items by default
      query = query.andWhere('x.Status = :status', { status: true });
      query = query.andWhere('(x.IsDeleted IS NULL OR x.IsDeleted = :isDeleted)', { isDeleted: false });

      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.Orders', 'ASC').addOrderBy('x.Name', 'ASC').getMany();
      const count = await query.getCount();

      // Transform data to match expected format
      const transformedData = _data.map(item => ({
        id: item.id,
        name: item.name,
        code: item.code,
        displayOrder: item.orders,
        status: item.status,
        parentId: item.parentId,
        address: item.address,
        phoneNumber: item.phoneNumber,
        email: item.email,
      }));

      return {
        data: transformedData,
        page: page || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getById(id: string): Promise<any> {
    try {
      const data = await this.uow
        .BhtnVeTinhRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id);
      if (!data) {
        throw new HttpException('VeTinh not found', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async create(model: CreateVeTinhDto): Promise<any> {
    try {
      const veTinh = new BhtnVeTinh();
      veTinh.id = this.generateUUID();
      veTinh.parentId = model.parentId || null;
      veTinh.name = model.name;
      veTinh.code = model.code || null;
      veTinh.orders = model.orders || 0;
      veTinh.status = model.status !== undefined ? model.status : true;
      veTinh.portalId = model.portalId || null;
      veTinh.idTinhThanhPho = model.idTinhThanhPho || null;
      veTinh.address = model.address || null;
      veTinh.phoneNumber = model.phoneNumber || null;
      veTinh.email = model.email || null;
      veTinh.idDonvi = model.idDonvi || null;
      veTinh.idHuyen = model.idHuyen || null;
      veTinh.idXa = model.idXa || null;
      veTinh.idTinhMoi = 0;
      veTinh.idxaMoi = 0;
      veTinh.updated = new Date();
      veTinh.isDeleted = false;

      await this.uow.BhtnVeTinhRepo().create(veTinh);
      return {
        message: 'VeTinh created successfully',
        data: veTinh,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async update(id: string, model: EditVeTinhDto): Promise<any> {
    try {
      const veTinh = await this.uow
        .BhtnVeTinhRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id);

      if (!veTinh) {
        throw new HttpException('VeTinh not found', HttpStatus.NOT_FOUND);
      }

      veTinh.parentId = model.parentId !== undefined ? model.parentId : veTinh.parentId;
      veTinh.name = model.name || veTinh.name;
      veTinh.code = model.code !== undefined ? model.code : veTinh.code;
      veTinh.orders = model.orders !== undefined ? model.orders : veTinh.orders;
      veTinh.status = model.status !== undefined ? model.status : veTinh.status;
      veTinh.portalId = model.portalId !== undefined ? model.portalId : veTinh.portalId;
      veTinh.idTinhThanhPho = model.idTinhThanhPho !== undefined ? model.idTinhThanhPho : veTinh.idTinhThanhPho;
      veTinh.address = model.address !== undefined ? model.address : veTinh.address;
      veTinh.phoneNumber = model.phoneNumber !== undefined ? model.phoneNumber : veTinh.phoneNumber;
      veTinh.email = model.email !== undefined ? model.email : veTinh.email;
      veTinh.idDonvi = model.idDonvi !== undefined ? model.idDonvi : veTinh.idDonvi;
      veTinh.idHuyen = model.idHuyen !== undefined ? model.idHuyen : veTinh.idHuyen;
      veTinh.idXa = model.idXa !== undefined ? model.idXa : veTinh.idXa;
      veTinh.updated = new Date();

      await this.uow.BhtnVeTinhRepo().update(veTinh);
      return {
        message: 'VeTinh updated successfully',
        data: veTinh,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async delete(id: string): Promise<any> {
    try {
      const veTinh = await this.uow
        .BhtnVeTinhRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id);

      if (!veTinh) {
        throw new HttpException('VeTinh not found', HttpStatus.NOT_FOUND);
      }

      // Soft delete
      veTinh.isDeleted = true;
      veTinh.updated = new Date();
      await this.uow.BhtnVeTinhRepo().update(veTinh);

      return {
        message: 'VeTinh deleted successfully',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}
