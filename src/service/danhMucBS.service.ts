import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { convertDataId, slugConvert, validateDate } from 'src/common/utils';
import { TblDkLamviec } from 'src/entity/sql/TblDkLamviec.entity';
import { TblDmkinhnghiem } from 'src/entity/sql/TblDmkinhnghiem.entity';
import { TblDmkynang } from 'src/entity/sql/TblDmkynang.entity';
import * as moment from 'moment';
import {
  CreateDmkynangDto,
  EditDmkynangDto,
  CreateDkLamviecDto,
  EditDkLamviecDto,
  EditDmHinhthucLamviecDto,
  CreateDmHinhthucLamviecDto,
  EditDmPhucloiDto,
  CreateDmPhucloiDto,
  EditDmkinhnghiemDto,
  CreateDmkinhnghiemDto,
  CreateDmMucdichLamviecDto,
  EditDmMucdichLamviecDto,
  CreateDmHinhthuctuyendungDto,
  EditDmHinhthuctuyendungDto,
  EditDmLoaihdldDto,
  CreateDmLoaihdldDto,
  DmMucLuongDto,
  DmCaLamViecDto,
  EditPhongbanDto,
  CreatePhongbanDto,
  CreateDmnhanvienDto,
  EditDmnhanvienDto,
  CreateDmVithevieclamDto,
  EditDmLoaiHinhNoilamviecDto,
  CreateDmLoaiHinhNoilamviecDto,
  EditDmLoaiThatnghiepDto,
  CreateDmLoaiThatnghiepDto,
  CreateDmTgThatnghiepDto,
  EditDmTgThatnghiepDto,
  EditDmLoaiBhDto,
  CreateDmLoaiBhDto,
  CreateDmhocviDto,
  EditDmhocviDto,
  DmQuymoLdDto,
  CreateDmCapduyetDto,
  EditDmCapduyetDto,
  GetHSnhanvienDto,
} from 'src/common/dto/danhMucBS.dto';
import { TblDmPhucloi } from 'src/entity/sql/TblDmPhucloi.entity';
import { TblDmHinhthucLamviec } from 'src/entity/sql/TblDmHinhthucLamviec.entity';
import { TblDmMucdichLamviec } from 'src/entity/sql/TblDmMucdichLamviec.entity';
import { TblDmHinhthuctuyendung } from 'src/entity/sql/TblDmHinhthuctuyendung.entity';
import { TblDmLoaihdld } from 'src/entity/sql/TblDmLoaihdld.entity';
import { TblDmMucLuong } from 'src/entity/sql/TblDmMucLuong.entity';
import { TblDmCaLamViec } from 'src/entity/sql/TblDmCaLamViec.entity';
import { TblPhongban } from 'src/entity/sql/TblPhongban.entity';
import { TblDmVithevieclam } from 'src/entity/sql/TblDmVithevieclam.entity';
import { TblDmnhanvien } from 'src/entity/sql/TblDmnhanvien.entity';
import { TblDmLoaiHinhNoilamviec } from 'src/entity/sql/TblDmLoaiHinhNoilamviec.entity';
import { TblDmLoaiThatnghiep } from 'src/entity/sql/TblDmLoaiThatnghiep.entity';
import { TblDmTgThatnghiep } from 'src/entity/sql/TblDmTgThatnghiep.entity';
import { TblDmLoaiBh } from 'src/entity/sql/TblDmLoaiBh.entity';
import { TblDmhocvi } from 'src/entity/sql/TblDmhocvi.entity';
import { TblDmQuymoLd } from 'src/entity/sql/TblDmQuymoLd.entity';
import { TblDmCapduyet } from 'src/entity/sql/TblDmCapduyet.entity';
import { saveBufferToFile } from '../common/fileUpload/multer';
import * as fs from 'fs';
import * as path from 'path';
// import { SearchBaseDto } from 'src/common/dto/common.dto';
import { SearchDanhmucDto } from 'src/common/dto/danhMuc.dto';
@Injectable()
export class DanhMucBSService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
  ) {}

  // Danh muc bo sung -dung chung
  async getDmBoSung(): Promise<any> {
    const data = [
      {
        id: 1,
        name: 'Kỹ năng nghề nghiệp',
        href: '',
      },
      {
        id: 2,
        name: 'Điều kiện làm việc',
        href: '',
      },
      {
        id: 3,
        name: 'Kinh nghiệm làm việc',
        href: '',
      },
      {
        id: 4,
        name: 'Phúc lợi xã hội',
        href: '',
      },
      {
        id: 5,
        name: 'Hình thức làm việc',
        href: '',
      },
      {
        id: 6,
        name: 'Mục đích làm việc',
        href: '',
      },
      {
        id: 7,
        name: 'Hình thức tuyển dụng',
        href: '',
      },
      {
        id: 8,
        name: 'Loại hợp đồng lao động',
        href: '',
      },
      {
        id: 9,
        name: 'Thời gian làm việc',
        href: '',
      },
      {
        id: 10,
        name: 'Đối tượng chính sách',
        href: '',
      },
      {
        id: 11,
        name: 'Mức lương dự kiến',
        href: '',
      },
      {
        id: 12,
        name: 'Ca làm việc',
        href: '',
      },
      {
        id: 13,
        name: 'Danh sách phòng ban',
        href: '',
      },
      {
        id: 14,
        name: 'Hồ sơ nhân viên',
        href: '',
      },
      {
        id: 15,
        name: 'Vị thế việc làm',
        href: '',
      },
      {
        id: 16,
        name: 'Lĩnh vực lao động',
        href: '',
      },
      {
        id: 17,
        name: 'Loại thất nghiệp',
        href: '',
      },
      {
        id: 18,
        name: 'Thời gian thất nghiệp',
        href: '',
      },
      {
        id: 19,
        name: 'Loại hình bảo hiểm',
        href: '',
      },
      {
        id: 20,
        name: 'Học hàm học vị',
        href: '',
      },
      {
        id: 21,
        name: 'Quy mô lao động',
        href: '',
      },
      {
        id: 22,
        name: 'Phân cấp duyệt hồ sơ',
        href: '',
      },
    ];
    data.forEach((item) => {
      item.href = slugConvert(item.name);
    });
    return { data: data };
  }
  // 1. Kỹ năng nghề nghiệp
  async getDmkynang(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmkynangRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmkynang(model: CreateDmkynangDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmKynang: TblDmkynang = new TblDmkynang();
    _dmKynang.createdBy = _author.userName;
    _dmKynang.modifiredBy = _author.userName;
    Object.assign(_dmKynang, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmkynangRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmKynang.displayOrder = largestValue + 1;
    } else {
      _dmKynang.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmKynang.status = model.status;
    let _check = await this.uow
      .TbDmkynangRepo()
      .getOne()
      .where((x) => x.idkn)
      .equal(model.idkn);

    if (_check) {
      throw new HttpException(
        {
          message: 'Kỹ năng nghề nghiệp đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmkynangRepo().create(_dmKynang);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmkynang(id, model: EditDmkynangDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmKynang: TblDmkynang = new TblDmkynang();
    _dmKynang.createdBy = _author.userName;
    _dmKynang.modifiredBy = _author.userName;
    Object.assign(_dmKynang, model);
    let _entity: TblDmkynang = await this.uow
      .TbDmkynangRepo()
      .getOne()
      .where((x) => x.idkn)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Kỹ năng nghề nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmKynang);
    try {
      await this.uow.TbDmkynangRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmkynang(id): Promise<any> {
    const _entity: TblDmkynang = await this.uow
      .TbDmkynangRepo()
      .getOne()
      .where((x) => x.idkn)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmkynangRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 2. Điều kiện làm việc
  async getDkLamviec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDkLamviecRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDkLamviec(model: CreateDkLamviecDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDkLamviec = new TblDkLamviec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    _item.createdDate = new Date();
    model.id = model.id.slice(0, 3);
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDkLamviecRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDkLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      throw new HttpException(
        {
          message: 'Mã điều kiện làm việc đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const queryBuilder = this.uow.TbDkLamviecRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDkLamviec).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDkLamviec(id, model: EditDkLamviecDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDkLamviec = new TblDkLamviec();
    _item.modifiredBy = _author.userName;
    _item.modifiredDate = new Date();
    Object.assign(_item, model);
    let _entity: TblDkLamviec = await this.uow
      .TbDkLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Điều kiện làm việc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDkLamviecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDkLamviec(id): Promise<any> {
    const _entity: TblDkLamviec = await this.uow
      .TbDkLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDkLamviecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 3. Kinh nghiệm làm việc
  async getDmkinhnghiem(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmkinhnghiemRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmkinhnghiem(model: CreateDmkinhnghiemDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmkinhnghiem = new TblDmkinhnghiem();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmkinhnghiemRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmkinhnghiemRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      const lastItem = await this.uow
        .TbDmkinhnghiemRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = String(Number(lastItem.id) + 1);
      }
    }
    try {
      const queryBuilder = this.uow
        .TbDmkinhnghiemRepo()
        .createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmkinhnghiem).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmkinhnghiem(id, model: EditDmkinhnghiemDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmkinhnghiem = new TblDmkinhnghiem();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmkinhnghiem = await this.uow
      .TbDmkinhnghiemRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Kinh nghiệm làm việc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmkinhnghiemRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmkinhnghiem(id): Promise<any> {
    const _entity: TblDmkinhnghiem = await this.uow
      .TbDmkinhnghiemRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmkinhnghiemRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 4. Phuc loi xa hoi
  async getDmPhucloi(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmPhucloiRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmPhucloi(model: CreateDmPhucloiDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmPhucloi = new TblDmPhucloi();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmPhucloiRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmPhucloiRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      throw new HttpException(
        {
          message: 'Mã phúc lợi đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      // const res = await this.uow.TbDmPhucloiRepo().create(_item);
      const queryBuilder = this.uow.TbDmPhucloiRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmPhucloi).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmPhucloi(id, model: EditDmPhucloiDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmPhucloi = new TblDmPhucloi();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmPhucloi = await this.uow
      .TbDmPhucloiRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Phúc lợi',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmPhucloiRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmPhucloi(id): Promise<any> {
    const _entity: TblDmPhucloi = await this.uow
      .TbDmPhucloiRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmPhucloiRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 5.Hình thức làm việc
  async getDmHinhthucLamviec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmHinhthucLamviecRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmHinhthucLamviec(
    model: CreateDmHinhthucLamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmHinhthucLamviec = new TblDmHinhthucLamviec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmHinhthucLamviecRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmHinhthucLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      throw new HttpException(
        {
          message: 'Hình thức đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      // const res = await this.uow.TbDmHinhthucLamviecRepo().create(_item);
      const queryBuilder = this.uow
        .TbDmHinhthucLamviecRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmHinhthucLamviec)
        .values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmHinhthucLamviec(
    id,
    model: EditDmHinhthucLamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmHinhthucLamviec = new TblDmHinhthucLamviec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmHinhthucLamviec = await this.uow
      .TbDmHinhthucLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Hình thức',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmHinhthucLamviecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmHinhthucLamviec(id): Promise<any> {
    const _entity: TblDmHinhthucLamviec = await this.uow
      .TbDmHinhthucLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmHinhthucLamviecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //   6. Mục đích làm việc
  async getDmMucdichLamviec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmMucdichLamviecRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmMucdichLamviec(
    model: CreateDmMucdichLamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmMucdichLamviec = new TblDmMucdichLamviec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmMucdichLamviecRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmMucdichLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      throw new HttpException(
        {
          message: 'Mục đích làm việc đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      // const res = await this.uow.TbDmMucdichLamviecRepo().create(_item);
      const queryBuilder = this.uow
        .TbDmMucdichLamviecRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmMucdichLamviec)
        .values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmMucdichLamviec(
    id,
    model: EditDmMucdichLamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmMucdichLamviec = new TblDmMucdichLamviec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmMucdichLamviec = await this.uow
      .TbDmMucdichLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mục đích làm việc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmMucdichLamviecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmMucdichLamviec(id): Promise<any> {
    const _entity: TblDmMucdichLamviec = await this.uow
      .TbDmMucdichLamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmMucdichLamviecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //   7. Hình thức tuyển dụng
  async getDmHinhthuctuyendung(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmHinhthuctuyendungRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmHinhthuctuyendung(
    model: CreateDmHinhthuctuyendungDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmHinhthuctuyendung = new TblDmHinhthuctuyendung();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmHinhthuctuyendungRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmHinhthuctuyendungRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      throw new HttpException(
        {
          message: 'Hình thức tuyển dụng đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const queryBuilder = this.uow
        .TbDmHinhthuctuyendungRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmHinhthuctuyendung)
        .values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmHinhthuctuyendung(
    id,
    model: EditDmHinhthuctuyendungDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmHinhthuctuyendung = new TblDmHinhthuctuyendung();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmHinhthuctuyendung = await this.uow
      .TbDmHinhthuctuyendungRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Hình thức tuyển dụng',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmHinhthuctuyendungRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmHinhthuctuyendung(id): Promise<any> {
    const _entity: TblDmHinhthuctuyendung = await this.uow
      .TbDmHinhthuctuyendungRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmHinhthuctuyendungRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //   8. Loại hợp đồng lao động
  async getDmLoaihdld(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmLoaihdldRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmLoaihdld(model: CreateDmLoaihdldDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaihdld = new TblDmLoaihdld();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmLoaihdldRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmLoaihdldRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);

    if (_check) {
      throw new HttpException(
        {
          message: 'Loại hợp đồng lao động đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const queryBuilder = this.uow.TbDmLoaihdldRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmLoaihdld).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmLoaihdld(id, model: EditDmLoaihdldDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaihdld = new TblDmLoaihdld();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmLoaihdld = await this.uow
      .TbDmLoaihdldRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Loại hợp đồng lao động',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmLoaihdldRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmLoaihdld(id): Promise<any> {
    const _entity: TblDmLoaihdld = await this.uow
      .TbDmLoaihdldRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmLoaihdldRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //   11. Mức lương làm việc
  async getDmMucLuong(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmMucLuongRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenMucLuong LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmMucLuong(model: DmMucLuongDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmMucLuong = new TblDmMucLuong();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmMucLuongRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    const body: any = model;
    let _check = await this.uow
      .TbDmMucLuongRepo()
      .getOne()
      .where((x) => x.idMucLuong)
      .equal(body.idMucLuong);

    if (_check) {
      const lastItem = await this.uow
        .TbDmMucLuongRepo()
        .createQueryBuilder('item')
        .orderBy('item.idMucLuong', 'DESC')
        .getOne();
      if (lastItem) {
        _item.idMucLuong = lastItem.idMucLuong + 1;
      } else {
        _item.idMucLuong = 1;
      }
    }
    try {
      const res = await this.uow.TbDmMucLuongRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmMucLuong(id, model: DmMucLuongDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmMucLuong = new TblDmMucLuong();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmMucLuong = await this.uow
      .TbDmMucLuongRepo()
      .getOne()
      .where((x) => x.idMucLuong)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mức lương làm việc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmMucLuongRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmMucLuong(id): Promise<any> {
    const _entity: TblDmMucLuong = await this.uow
      .TbDmMucLuongRepo()
      .getOne()
      .where((x) => x.idMucLuong)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmMucLuongRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  12. Ca làm việc
  async getDmCaLamViec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmCaLamViecRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmCaLamViec(model: DmCaLamViecDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmCaLamViec = new TblDmCaLamViec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmCaLamViecRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmCaLamViecRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(_item.ma);

    if (_check) {
      delete _item.ma;
      // throw new HttpException(
      //   {
      //     message: 'Ca làm việc đã tồn tại',
      //     status: HttpStatus.BAD_REQUEST,
      //   },
      //   HttpStatus.BAD_REQUEST,
      // );
    }
    try {
      const res = await this.uow.TbDmCaLamViecRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmCaLamViec(id, model: DmCaLamViecDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmCaLamViec = new TblDmCaLamViec();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblDmCaLamViec = await this.uow
      .TbDmCaLamViecRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Ca làm việc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmCaLamViecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmCaLamViec(id): Promise<any> {
    const _entity: TblDmCaLamViec = await this.uow
      .TbDmCaLamViecRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmCaLamViecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  13. Danh sách phòng ban
  async getPhongban(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbPhongbanRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenphong LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addPhongban(model: CreatePhongbanDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblPhongban = new TblPhongban();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbPhongbanRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbPhongbanRepo()
      .getOne()
      .where((x) => x.maphong)
      .equal(model.maphong);
    if (_check) {
      const lastItem = await this.uow
        .TbPhongbanRepo()
        .createQueryBuilder('item')
        .orderBy('item.maphong', 'DESC')
        .getOne();
      if (lastItem) {
        _item.maphong = String(Number(lastItem.maphong) + 1);
      } else {
        _item.maphong = '1';
      }
    }
    _item.madonvi = 'TTDVVLBD';
    try {
      // const res = await this.uow.TbPhongbanRepo().create(_item);
      const queryBuilder = this.uow.TbPhongbanRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblPhongban).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editPhongban(id, model: EditPhongbanDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblPhongban = new TblPhongban();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    Object.assign(_item, model);
    let _entity: TblPhongban = await this.uow
      .TbPhongbanRepo()
      .getOne()
      .where((x) => x.maphong)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Phòng ban',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbPhongbanRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deletePhongban(id): Promise<any> {
    const _entity: TblPhongban = await this.uow
      .TbPhongbanRepo()
      .getOne()
      .where((x) => x.maphong)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbPhongbanRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  14. Hồ sơ nhân viên
  async getHsNhanvien(model: GetHSnhanvienDto): Promise<any> {
    const { maphong, limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbtbDmnhanvienRepo()
        .createQueryBuilder('nhanvien')
        .leftJoinAndSelect('nhanvien.maphong', 'maphong')
        .orderBy('nhanvien.sott', 'ASC');
      let totalQuery = await query.getCount();
      if (maphong && maphong !== null) {
        query = query.where('nhanvien.maphong = :maphong', { maphong });
      }
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`nhanvien.hoten LIKE N'%${formattedSearch}%'`);
        // .orWhere(`nhanvien.holot LIKE N'%${formattedSearch}%'`)
      }
      if (limit && page) {
        query = query.skip(offset).take(limit || 100);
      }
      const _data: any = await query.getMany();

      const promises = _data.map(async (item) => {
        const tenChucDanh = await this.uow
          .TbDmChucDanhRepo()
          .getOne()
          .where((x) => x.maChucDanh)
          .equal(item.idchucvu);
        item.chucvu = tenChucDanh?.tenChucDanh;
      });
      await Promise.all(promises);
      const simplifiedData = _data.map((e) => {
        return {
          ...e,
          maphong: e?.maphong?.maphong,
          tenphong: e?.maphong?.tenphong,
          gioitinh:
            e?.gioitinh == 0 ? 'Nữ' : e?.gioitinh == 1 ? 'Nam' : e?.gioitinh,
          hoten: e.holot + ' ' + e.ten,
          idGioitinh:
            e?.gioitinh === 'Nam'
              ? '1'
              : e?.gioitinh === 'Nữ'
              ? '0'
              : e?.gioitinh,
        };
      });
      return {
        data: simplifiedData,
        total: await query.getCount(),
        totalQuery,
        page: offset || 1,
        limit: limit,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addHsNhanvien(
    model: CreateDmnhanvienDto,
    author,
    file: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);

    // Create a new instance of TblDmnhanvien
    const _item: TblDmnhanvien = new TblDmnhanvien();
    const body: any = model;
    // Exclude computed column 'hoten' from the model
    const { hoten, ...modelWithoutHoten } = body;
    // Assign properties from the model to the _item instance
    Object.assign(_item, modelWithoutHoten);
    _item.nguoinhap = _author.userName;
    _item.nguoisua = _author.userName;
    _item.ngaynhap = new Date();
    _item.ngaysua = new Date();
    _item.ngaysinh = moment(model.ngaysinh, 'DD-MM-YYYY').toDate();
    const parsedDate = moment(model.ngaycap, 'DD-MM-YYYY', true);
    if (parsedDate.isValid()) {
      _item.ngaycap = parsedDate.toDate();
    } else {
      _item.ngaycap = new Date();
    }
    _item.ngayluuhs = moment(model.ngayluuhs, 'DD-MM-YYYY').toDate();
    // Ensure holot and ten are provided for computing hoten
    if (!model.holot || !model.ten) {
      throw new HttpException(
        {
          message: 'Both holot and ten must be provided',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    // Set `sott` field based on existing data
    if (!model.sott) {
      const getLength = await this.uow.TbtbDmnhanvienRepo().getAll();
      const largestValue =
        getLength?.reduce((max, e) => Math.max(max, e.sott), 0) || 0;
      _item.sott = largestValue + 1;
    } else {
      _item.sott = model.sott;
    }

    // Check for duplicate `manv`
    const _check = await this.uow
      .TbtbDmnhanvienRepo()
      .getOne()
      .where((x) => x.manv)
      .equal(model.manv);
    if (_check) {
      throw new HttpException(
        {
          message: 'Mã nhân viên đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    // Handle file upload for avatar
    if (file) {
      _item.avatar = file.buffer;
      _item.avatarUrl = `/public/${file.filename}`;
    }

    // Save avatar from buffer if present in model
    const avatarBuffer = model.avatar;
    if (avatarBuffer) {
      try {
        _item.avatarUrl = await saveBufferToFile(avatarBuffer, 'avatar.jpg');
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
    // Try to insert the new record
    try {
      const queryBuilder = this.uow
        .TbtbDmnhanvienRepo()
        .createQueryBuilder('abc')
        .insert()
        .into(TblDmnhanvien)
        .values(_item);
      const res = await queryBuilder.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      console.error('Insert error:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editHsNhanvien(
    id,
    model: EditDmnhanvienDto,
    author,
    file: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    // const _item: TblDmnhanvien = new TblDmnhanvien();
    // Object.assign(_item, model);
    let _entity: TblDmnhanvien = await this.uow
      .TbtbDmnhanvienRepo()
      .getOne()
      .where((x) => x.manv)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mã nhân viên',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    _entity.nguoisua = _author.userName;
    _entity.ngaysua = new Date();
    // Handle file upload and deletion of old avatar
    if (file) {
      // Check if there is an existing avatar URL
      if (_entity.avatarUrl) {
        const oldAvatarPath = path.join(process.cwd(), _entity.avatarUrl);
        try {
          await fs.promises.unlink(oldAvatarPath);
          console.log(`Deleted old avatar: ${oldAvatarPath}`);
        } catch (error) {
          console.error(`Failed to delete old avatar: ${error.message}`);
        }
      }
      _entity.avatar = file.buffer;
      _entity.avatarUrl = `/public/${file.filename}`;
    } else {
      _entity.avatar = model.avatar;
      _entity.avatarUrl = null;
    }
    _entity.ngaysinh = moment(model.ngaysinh, 'DD-MM-YYYY').toDate();
    const parsedDate = moment(model.ngaycap, 'DD-MM-YYYY', true);
    if (parsedDate.isValid()) {
      _entity.ngaycap = parsedDate.toDate();
    } else {
      _entity.ngaycap = new Date();
    }
    _entity.ngayluuhs = moment(model.ngayluuhs, 'DD-MM-YYYY').toDate();
    try {
      await this.uow.TbtbDmnhanvienRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteHsNhanvien(id: string): Promise<any> {
    try {
      const _entity: TblDmnhanvien = await this.uow
        .TbtbDmnhanvienRepo()
        .getOne()
        .where((x) => x.manv)
        .equal(id);

      if (!_entity) {
        throw new HttpException(
          {
            message: 'Không tìm thấy Mã nhân viên',
            status: HttpStatus.NOT_FOUND,
          },
          HttpStatus.NOT_FOUND,
        );
      }

      // Check if there is an existing avatar URL and delete the corresponding file
      if (_entity.avatarUrl) {
        const avatarPath = path.join(process.cwd(), _entity.avatarUrl);
        try {
          await fs.promises.unlink(avatarPath);
          console.log(`Deleted avatar: ${avatarPath}`);
        } catch (error) {
          console.error(`Failed to delete avatar: ${error.message}`);
        }
      }

      try {
        await this.uow.TbtbDmnhanvienRepo().delete(_entity);
        return {
          status: HttpStatus.OK,
          message: 'Xoá thành công!',
        };
      } catch (error) {
        console.error(`Failed to delete entity: ${error.message}`);
        // Retry mechanism or fallback to another API can be implemented here
        // For example, you can retry the deletion or use another method to handle the deletion
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Xoá thất bại. Vui lòng thử lại sau!',
        };
      }
    } catch (error) {
      console.error(`Error occurred: ${error.message}`);
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Đã xảy ra lỗi. Vui lòng thử lại sau!',
      };
    }
  }

  //  15. Vị thế việc làm
  async getDmVithevieclam(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmVithevieclamRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addVithevieclam(model: CreateDmVithevieclamDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmVithevieclam = new TblDmVithevieclam();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmVithevieclamRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmVithevieclamRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TbDmVithevieclamRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = lastItem.id + 1;
      } else {
        _item.id = 1;
      }
    }
    try {
      const queryBuilder = this.uow
        .TbDmVithevieclamRepo()
        .createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmVithevieclam).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editVithevieclam(id, model: EditDmnhanvienDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmVithevieclam = new TblDmVithevieclam();
    Object.assign(_item, model);
    let _entity: TblDmVithevieclam = await this.uow
      .TbDmVithevieclamRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Vị thế việc làm',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmVithevieclamRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteVithevieclam(id): Promise<any> {
    const _entity: TblDmVithevieclam = await this.uow
      .TbDmVithevieclamRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmVithevieclamRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  16. Lĩnh vực lao động
  async getDmLoaiHinhNoilamviec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmLoaiHinhNoilamviecRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmLoaiHinhNoilamviec(
    model: CreateDmLoaiHinhNoilamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiHinhNoilamviec = new TblDmLoaiHinhNoilamviec();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmLoaiHinhNoilamviecRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmLoaiHinhNoilamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TbDmLoaiHinhNoilamviecRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = lastItem.id + 1;
      } else {
        _item.id = 1;
      }
    }
    try {
      const queryBuilder = this.uow
        .TbDmLoaiHinhNoilamviecRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmLoaiHinhNoilamviec)
        .values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmLoaiHinhNoilamviec(
    id,
    model: EditDmLoaiHinhNoilamviecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiHinhNoilamviec = new TblDmLoaiHinhNoilamviec();
    Object.assign(_item, model);
    let _entity: TblDmLoaiHinhNoilamviec = await this.uow
      .TbDmLoaiHinhNoilamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Lĩnh vực lao động',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmLoaiHinhNoilamviecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmLoaiHinhNoilamviec(id): Promise<any> {
    const _entity: TblDmLoaiHinhNoilamviec = await this.uow
      .TbDmLoaiHinhNoilamviecRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmLoaiHinhNoilamviecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  17. Loại thất nghiệp
  async getDmLoaiThatnghiep(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmLoaiThatnghiepRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tencoso LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmLoaiThatnghiep(
    model: CreateDmLoaiThatnghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiThatnghiep = new TblDmLoaiThatnghiep();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmLoaiThatnghiepRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmLoaiThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TbDmLoaiThatnghiepRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = lastItem.id + 1;
      } else {
        _item.id = 1;
      }
    }
    try {
      const queryBuilder = this.uow
        .TbDmLoaiThatnghiepRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmLoaiThatnghiep)
        .values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmLoaiThatnghiep(
    id,
    model: EditDmLoaiThatnghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiThatnghiep = new TblDmLoaiThatnghiep();
    Object.assign(_item, model);
    let _entity: TblDmLoaiThatnghiep = await this.uow
      .TbDmLoaiThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Loại thất nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmLoaiThatnghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmLoaiThatnghiep(id): Promise<any> {
    const _entity: TblDmLoaiThatnghiep = await this.uow
      .TbDmLoaiThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmLoaiThatnghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  18. Thời gian thất nghiệp
  async getDmTgThatnghiep(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTgThatnghiepRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmTgThatnghiep(
    model: CreateDmTgThatnghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmTgThatnghiep = new TblDmTgThatnghiep();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmTgThatnghiepRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmTgThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TbDmTgThatnghiepRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = lastItem.id + 1;
      } else {
        _item.id = 1;
      }
    }
    try {
      // const res = await this.uow.TbDmTgThatnghiepRepo().create(_item);
      const queryBuilder = this.uow
        .TbDmTgThatnghiepRepo()
        .createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmTgThatnghiep).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmTgThatnghiep(
    id,
    model: EditDmTgThatnghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmTgThatnghiep = new TblDmTgThatnghiep();
    Object.assign(_item, model);
    let _entity: TblDmTgThatnghiep = await this.uow
      .TbDmTgThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Thời gian thất nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmTgThatnghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmTgThatnghiep(id): Promise<any> {
    const _entity: TblDmTgThatnghiep = await this.uow
      .TbDmTgThatnghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTgThatnghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  19. Loại hình bảo hiểm
  async getDmLoaiBh(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmLoaiBhRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmLoaiBh(model: CreateDmLoaiBhDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiBh = new TblDmLoaiBh();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmLoaiBhRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    let _check = await this.uow
      .TbDmLoaiBhRepo()
      .getOne()
      .where((x) => x.id)
      .equal(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TbDmLoaiBhRepo()
        .createQueryBuilder('item')
        .orderBy('item.id', 'DESC')
        .getOne();
      if (lastItem) {
        _item.id = lastItem.id + 1;
      } else {
        _item.id = 1;
      }
    }
    try {
      const queryBuilder = this.uow.TbDmLoaiBhRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmLoaiBh).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmLoaiBh(id, model: EditDmLoaiBhDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiBh = new TblDmLoaiBh();
    Object.assign(_item, model);
    let _entity: TblDmLoaiBh = await this.uow
      .TbDmLoaiBhRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Loại bảo hiểm',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmLoaiBhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmLoaiBh(id): Promise<any> {
    const _entity: TblDmLoaiBh = await this.uow
      .TbDmLoaiBhRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmLoaiBhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  20. Học hàm học vị
  async getDmhocvi(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmhocviRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmhocvi(model: CreateDmhocviDto): Promise<any> {
    const _item: TblDmhocvi = new TblDmhocvi();
    Object.assign(_item, model);
    if (!model.sott) {
      let getLength = await this.uow.TbDmhocviRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _item.sott = largestValue + 1;
    } else {
      _item.sott = model.sott;
    }
    let _check = await this.uow
      .TbDmhocviRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(model.ma);
    if (_check) {
      const lastItem = await this.uow
        .TbDmhocviRepo()
        .createQueryBuilder('item')
        .orderBy('item.ma', 'DESC')
        .getOne();
      if (lastItem) {
        _item.ma = String(Number(lastItem.ma) + 1);
      } else {
        _item.ma = '1';
      }
    }
    try {
      const res = await this.uow.TbDmhocviRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmhocvi(id, model: EditDmhocviDto): Promise<any> {
    let _entity: TblDmhocvi = await this.uow
      .TbDmhocviRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Học vị',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.ten = model.ten;
    _entity.show = model.show;
    _entity.sott = model.sott;
    try {
      await this.uow.TbDmhocviRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      // throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR)
      throw new HttpException(
        `Error: ${error}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  async deleteDmhocvi(id): Promise<any> {
    const _entity: TblDmhocvi = await this.uow
      .TbDmhocviRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmhocviRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  21. Quy mô lao động
  async getDmQuymoLd(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmQuymoLdRepo()
        .createQueryBuilder('x')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenQuymo LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmQuymoLd(model: DmQuymoLdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmQuymoLd = new TblDmQuymoLd();
    _item.createdBy = _author.userName;
    _item.createdDate = new Date();
    Object.assign(_item, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmQuymoLdRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    const body: any = model;
    let _check = await this.uow
      .TbDmQuymoLdRepo()
      .getOne()
      .where((x) => x.idQuymo)
      .equal(body.idQuymo);
    if (_check) {
      const lastItem = await this.uow
        .TbDmQuymoLdRepo()
        .createQueryBuilder('item')
        .orderBy('item.idQuymo', 'DESC')
        .getOne();
      if (lastItem) {
        _item.idQuymo = lastItem.idQuymo + 1;
      } else {
        _item.idQuymo = 1;
      }
    }
    try {
      const queryBuilder = this.uow.TbDmQuymoLdRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmQuymoLd).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmQuymoLd(id, model: DmQuymoLdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmQuymoLd = new TblDmQuymoLd();
    Object.assign(_item, model);
    let _entity: TblDmQuymoLd = await this.uow
      .TbDmQuymoLdRepo()
      .getOne()
      .where((x) => x.idQuymo)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Quy mô lao động',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmQuymoLdRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmQuymoLd(id): Promise<any> {
    const _entity: TblDmQuymoLd = await this.uow
      .TbDmQuymoLdRepo()
      .getOne()
      .where((x) => x.idQuymo)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmQuymoLdRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  22. Phân cấp duyệt hồ sơ
  async getDmCapduyet(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmCapduyetRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmCapduyet(model: CreateDmCapduyetDto): Promise<any> {
    const _item: TblDmCapduyet = new TblDmCapduyet();
    Object.assign(_item, model);
    let _check = await this.uow
      .TbDmCapduyetRepo()
      .getOne()
      .where((x) => x.idCap)
      .equal(model.idCap);
    if (_check) {
      const lastItem = await this.uow
        .TbDmCapduyetRepo()
        .createQueryBuilder('item')
        .orderBy('item.idCap', 'DESC')
        .getOne();
      if (lastItem) {
        _item.idCap = lastItem.idCap + 1;
      } else {
        _item.idCap = 1;
      }
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _item.status = model.status;
    try {
      const queryBuilder = this.uow.TbDmCapduyetRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmCapduyet).values(_item);
      const res = await query.execute();
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmCapduyet(id, model: EditDmCapduyetDto): Promise<any> {
    const _item: TblDmCapduyet = new TblDmCapduyet();
    Object.assign(_item, model);
    let _entity: TblDmCapduyet = await this.uow
      .TbDmCapduyetRepo()
      .getOne()
      .where((x) => x.idCap)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Cấp duyệt',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _item);
    try {
      await this.uow.TbDmCapduyetRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmCapduyet(id): Promise<any> {
    const _entity: TblDmCapduyet = await this.uow
      .TbDmCapduyetRepo()
      .getOne()
      .where((x) => x.idCap)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmCapduyetRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async getDmDoiTuong(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmDoituongRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.dtcsTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('dtcsId', 'dtcsTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
