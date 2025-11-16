import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import {
  SearchDanhmucDto,
  CreateAppDonviDto,
  CreateDmBacHocDaotaoDto,
  CreateDmChucDanhDto,
  CreateDmChuyenMonDto,
  CreateDmDoiTuongDto,
  CreateDmHuyenDto,
  CreateDmLoaiHinhDoanhNghiepDto,
  CreateDmNDaotaoNgheDto,
  CreateDmNNKinhteDto,
  CreateDmNNTuyendungDto,
  CreateDmNguonThuThapDto,
  CreateDmNguonViecLamDto,
  CreateDmQuocGiaDto,
  CreateDmTTTanTatDto,
  CreateDmTgLamViecDto,
  CreateDmThonDto,
  CreateDmTinhDto,
  CreateDmTrinhDoNgoaiNguDto,
  CreateDmTrinhDoTinHocDto,
  CreateDmXanDto,
  CreateDmchuyennganhDto,
  DmCapdoNghenghiepDto,
  DmDanTocDto,
  DmHinhThucDaoTaoDto,
  DmHinhThucDoanhNghiepDto,
  DmNganhHocDto,
  DmTDHocvanDto,
  DmTDVanhoaDto,
  DmTongiaoDto,
  EditAppDonviDto,
  EditDmBacHocDaotaoDto,
  EditDmChucDanhDto,
  EditDmChuyenMonDto,
  EditDmHuyenDto,
  EditDmLoaiHinhDoanhNghiepDto,
  EditDmNDaotaoNgheDto,
  EditDmNNKinhteDto,
  EditDmNNTuyendungDto,
  EditDmNguonThuThapDto,
  EditDmNguonViecLamDto,
  EditDmQuocGiaDto,
  EditDmTTTanTatDto,
  EditDmTgLamViecDto,
  EditDmThonDto,
  EditDmTinhDto,
  EditDmTrinhDoNgoaiNguDto,
  EditDmTrinhDoTinHocDto,
  EditDmXanDto,
  EditDmchuyennganhDto,
  GetDmThonDto,
  GetDmXaDto,
  GetHuyenDto,
  GetLevelJobDto,
  KhuCongnghiepDto,
  KCNDto,
  TinhtrangVieclamDto,
  PhanloaiVieclamDto,
  GetLevelJobAllDto,
  GetDmXaMoiDto,
} from 'src/common/dto/danhMuc.dto';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { TblDmChucDanh } from 'src/entity/sql/TblDmChucDanh.entity';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { TblDmChuyenMon } from 'src/entity/sql/TblDmChuyenMon.entity';
import { TblDmTinhTrangTanTat } from 'src/entity/sql/TblDmTinhTrangTanTat.entity';
import { TblDmDoiTuongChinhSach } from 'src/entity/sql/TblDmDoiTuongChinhSach.entity';
import { TblDmThoiGianLamViec } from 'src/entity/sql/TblDmThoiGianLamViec.entity';
import { TblDmNganh } from 'src/entity/sql/TblDmNganh.entity';
import { TblDmNganhKinhTe } from 'src/entity/sql/TblDmNganhKinhTe.entity';
import { TblDmNgheDaoTao } from 'src/entity/sql/TblDmNgheDaoTao.entity';
import { TblDmBacMonDaoTao } from 'src/entity/sql/TblDmBacMonDaoTao.entity';
import { TblDmCapnghe } from 'src/entity/sql/TblDmCapnghe.entity';
import { TblDmchuyennganh } from 'src/entity/sql/TblDmchuyennganh.entity';
import { TblDmNguonViecLam } from 'src/entity/sql/TblDmNguonViecLam.entity';
import { TblDmNguonThuThap } from 'src/entity/sql/TblDmNguonThuThap.entity';
import { TblDmDanToc } from 'src/entity/sql/TblDmDanToc.entity';
import { TblDmTongiao } from 'src/entity/sql/TblDmTongiao.entity';
import { TblDmQuocGia } from 'src/entity/sql/TblDmQuocGia.entity';
import { abbreviate, convertDataId } from 'src/common/utils';
import { TblDmTinh } from 'src/entity/sql/TblDmTinh.entity';
import { TblDmHuyen } from 'src/entity/sql/TblDmHuyen.entity';
import { TblDmXa } from 'src/entity/sql/TblDmXa.entity';
import { TblDmTrinhDoHocVanDtn } from 'src/entity/sql/TblDmTrinhDoHocVanDtn.entity';
import { TblDmTrinhDoHocVan } from 'src/entity/sql/TblDmTrinhDoHocVan.entity';
import { TblDmTrinhDoTinHoc } from 'src/entity/sql/TblDmTrinhDoTinHoc.entity';
import { TblDmTrinhDoNgoaiNgu } from 'src/entity/sql/TblDmTrinhDoNgoaiNgu.entity';
import { TblDmHinhThucDaoTao } from 'src/entity/sql/TblDmHinhThucDaoTao.entity';
import { TblDmHinhThucDoanhNghiep } from 'src/entity/sql/TblDmHinhThucDoanhNghiep.entity';
import { TblDmLoaiHinhDoanhNghiep } from 'src/entity/sql/TblDmLoaiHinhDoanhNghiep.entity';
// import { TblDmNganhHoc } from 'src/entity/sql/TblDmNganhHoc.entity';
import { TblDmThon } from 'src/entity/sql/TblDmThon.entity';
import { TblAppDonvi } from 'src/entity/sql/TblAppDonvi.entity';
import { saveBufferToFile } from 'src/common/fileUpload/multer';
import * as fs from 'fs';
import * as path from 'path';
// import { SearchBaseDto } from 'src/common/dto/common.dto';
// import { normalizeVietnamese } from 'src/utils/common.utils';
import { TblDmNoiDaotao } from 'src/entity/sql/TblDmNoiDaotao.entity';
import { TblDmKhuCongNghiep } from 'src/entity/sql/TblDmKhuCongNghiep.entity';
import { TblDmTinhTrangViecLam } from 'src/entity/sql/TblDmTinhTrangViecLam.entity';
import { TblDmLoaiViecLam } from 'src/entity/sql/TblDmLoaiViecLam.entity';
@Injectable()
export class DanhMucService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
  ) {}

  async getDmChucDanh(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmChucDanhRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenChucDanh LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maChucDanh', 'tenChucDanh', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmChucDanh(model: CreateDmChucDanhDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmChucdanh: TblDmChucDanh = new TblDmChucDanh();
    _dmChucdanh.createdBy = _author.userName;
    _dmChucdanh.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmChucDanhRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, chucDanh) => Math.max(max, chucDanh.displayOrder),
        0,
      );
      _dmChucdanh.displayOrder = largestValue + 1;
    } else {
      _dmChucdanh.displayOrder = model.displayOrder;
    }
    _dmChucdanh.displayOrder = model.displayOrder;
    _dmChucdanh.tenChucDanh = model.tenChucDanh;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmChucdanh.status = model.status;
    _dmChucdanh.idLoai = 0;
    try {
      const res = await this.uow.TbDmChucDanhRepo().create(_dmChucdanh);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm Chức Danh thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmChucDanh(
    maChucDanh: number,
    model: EditDmChucDanhDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    let _entity: TblDmChucDanh = await this.uow
      .TbDmChucDanhRepo()
      .getOne()
      .where((x) => x.maChucDanh)
      .equal(maChucDanh);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.TbDmChucDanhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật Chức Danh thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmChucDanh(id: number): Promise<any> {
    const _entity = await this.uow
      .TbDmChucDanhRepo()
      .getOne()
      .where((x) => x.maChucDanh)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmChucDanhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //Chuyen Mon
  async getDmChuyenMon(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmChuyenMonRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();

      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenChuyenMon LIKE N'%${formattedSearch}%'`);
      }

      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maChuyenMon', 'tenChuyenMon', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmChuyenMon(model: CreateDmChuyenMonDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmChuyenMon: TblDmChuyenMon = new TblDmChuyenMon();
    _dmChuyenMon.createdBy = _author.userName;
    _dmChuyenMon.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmChuyenMonRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, chuyenMon) => Math.max(max, chuyenMon.displayOrder),
        0,
      );
      _dmChuyenMon.displayOrder = largestValue + 1;
    } else {
      _dmChuyenMon.displayOrder = model.displayOrder;
    }
    _dmChuyenMon.tenChuyenMon = model.tenChuyenMon;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmChuyenMon.status = model.status;
    try {
      const res = await this.uow.TbDmChuyenMonRepo().create(_dmChuyenMon);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm Chuyên Môn thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmChuyenMon(
    maChuyenMon: number,
    model: EditDmChuyenMonDto,
    author,
  ): Promise<any> {
    const _author = await this.authService
      .GetDetailUser(author.user_id)
      .catch((err) => {
        throw err;
      });
    let _entity: TblDmChuyenMon = await this.uow
      .TbDmChuyenMonRepo()
      .getOne()
      .where((x) => x.maChuyenMon)
      .equal(maChuyenMon)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.TbDmChuyenMonRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật Chuyên Môn thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmChuyenMon(id: number): Promise<any> {
    const _entity: TblDmChuyenMon = await this.uow
      .TbDmChuyenMonRepo()
      .getOne()
      .where((x) => x.maChuyenMon)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmChuyenMonRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //Doi Tuong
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
  async addDmDoiTuong(model: CreateDmDoiTuongDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDoiTuong: TblDmDoiTuongChinhSach = new TblDmDoiTuongChinhSach();
    _dmDoiTuong.createdBy = _author.userName;
    _dmDoiTuong.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmDoituongRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, doiTuong) => Math.max(max, doiTuong.displayOrder),
        0,
      );
      _dmDoiTuong.displayOrder = largestValue + 1;
    } else {
      _dmDoiTuong.displayOrder = model.displayOrder;
    }
    _dmDoiTuong.dtcsTen = model.dtcsTen;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmDoiTuong.status = model.status;
    try {
      const res = await this.uow.TbDmDoituongRepo().create(_dmDoiTuong);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm Đối Tượng thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmDoiTuong(dtcsId, model, author): Promise<any> {
    if (!dtcsId) {
      dtcsId = model.id;
    }
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDoiTuong: TblDmDoiTuongChinhSach = new TblDmDoiTuongChinhSach();
    _dmDoiTuong.createdBy = _author.userName;
    _dmDoiTuong.modifiredBy = _author.userName;
    let _entity: TblDmDoiTuongChinhSach = await this.uow
      .TbDmDoituongRepo()
      .getOne()
      .where((x) => x.dtcsId)
      .equal(dtcsId)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.TbDmDoituongRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật Đối Tượng thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmDoiTuong(id): Promise<any> {
    const _entity: TblDmDoiTuongChinhSach = await this.uow
      .TbDmDoituongRepo()
      .getOne()
      .where((x) => x.dtcsId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmDoituongRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmTTTantat(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTTTanTatRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tantatTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('tantatId', 'tantatTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmTTTantat(model: CreateDmTTTanTatDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDTTTanTat: TblDmTinhTrangTanTat = new TblDmTinhTrangTanTat();
    _dmDTTTanTat.createdBy = _author.userName;
    _dmDTTTanTat.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTTTanTatRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, ttTanTat) => Math.max(max, ttTanTat.displayOrder),
        0,
      );
      _dmDTTTanTat.displayOrder = largestValue + 1;
    } else {
      _dmDTTTanTat.displayOrder = model.displayOrder;
    }
    _dmDTTTanTat.tantatTen = model.tantatTen;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmDTTTanTat.status = model.status;
    try {
      const res = await this.uow.TbDmTTTanTatRepo().create(_dmDTTTanTat);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmTTTantat(
    tantatId,
    model: EditDmTTTanTatDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDTTTanTat: TblDmTinhTrangTanTat = new TblDmTinhTrangTanTat();
    _dmDTTTanTat.createdBy = _author.userName;
    _dmDTTTanTat.modifiredBy = _author.userName;
    let _entity: TblDmTinhTrangTanTat = await this.uow
      .TbDmTTTanTatRepo()
      .getOne()
      .where((x) => x.tantatId)
      .equal(tantatId)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.TbDmTTTanTatRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmTTTantat(id): Promise<any> {
    const _entity: TblDmTinhTrangTanTat = await this.uow
      .TbDmTTTanTatRepo()
      .getOne()
      .where((x) => x.tantatId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTTTanTatRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmTgLamViec(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTGLamViecRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenThoigian LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maThoigian', 'tenThoigian', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmTgLamViec(model: CreateDmTgLamViecDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTgLamviec: TblDmThoiGianLamViec = new TblDmThoiGianLamViec();
    _dmTgLamviec.createdBy = _author.userName;
    _dmTgLamviec.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTGLamViecRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, ttTgLamviec) => Math.max(max, ttTgLamviec.displayOrder),
        0,
      );
      _dmTgLamviec.displayOrder = largestValue + 1;
    } else {
      _dmTgLamviec.displayOrder = model.displayOrder;
    }
    _dmTgLamviec.tenThoigian = model.tenThoigian;
    _dmTgLamviec.idhinhthuclamviec =
      model?.idhinhthuclamviec || abbreviate(model.tenThoigian);
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTgLamviec.status = model.status;
    const _checkName = await this.uow
      .TbDmTGLamViecRepo()
      .getOne()
      .where((x) => x.tenThoigian)
      .equal(_dmTgLamviec.tenThoigian);
    if (_checkName) {
      throw new HttpException(
        `Error: Tên thời gian làm việc đã có !`,
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmTGLamViecRepo().create(_dmTgLamviec);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(
        `Error: ${error}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  async editDmTgLamViec(
    maThoigian,
    model: EditDmTgLamViecDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTgLamviec: TblDmThoiGianLamViec = new TblDmThoiGianLamViec();
    _dmTgLamviec.createdBy = _author.userName;
    _dmTgLamviec.modifiredBy = _author.userName;
    let _entity: TblDmThoiGianLamViec = await this.uow
      .TbDmTGLamViecRepo()
      .getOne()
      .where((x) => x.maThoigian)
      .equal(maThoigian)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.TbDmTGLamViecRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmTgLamViec(maThoigian): Promise<any> {
    const _entity: TblDmThoiGianLamViec = await this.uow
      .TbDmTGLamViecRepo()
      .getOne()
      .where((x) => x.maThoigian)
      .equal(maThoigian);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTGLamViecRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmNNTuyendung(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmNganhRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.nganhTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('nganhId', 'nganhTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmNhomNganh(): Promise<any> {
    try {
      let _data = await this.uow
        .TbDmNhomNganhRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      return {
        data: _data,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmNNTuyendung(model: CreateDmNNTuyendungDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNNTuyendung: TblDmNganh = new TblDmNganh();
    _dmNNTuyendung.createdBy = _author.userName;
    _dmNNTuyendung.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmNganhRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, ttTgLamviec) => Math.max(max, ttTgLamviec.displayOrder),
        0,
      );
      _dmNNTuyendung.displayOrder = largestValue + 1;
    } else {
      _dmNNTuyendung.displayOrder = model.displayOrder;
    }
    _dmNNTuyendung.nganhTen = model.nganhTen;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmNNTuyendung.status = model.status;
    if (model.manhom) {
      let _checkMaNhom = await this.uow
        .TbDmNhomNganhRepo()
        .getOne()
        .where((x) => x.ma)
        .equal(model.manhom);
      if (!_checkMaNhom) {
        throw new HttpException(
          {
            message: 'Mã nhóm không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNNTuyendung.manhom = model.manhom.toUpperCase();
      }
    }
    try {
      const res = await this.uow.TbDmNganhRepo().create(_dmNNTuyendung);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmNNTuyendung(
    nganhId,
    model: EditDmNNTuyendungDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNNTuyendung: TblDmNganh = new TblDmNganh();
    _dmNNTuyendung.createdBy = _author.userName;
    _dmNNTuyendung.modifiredBy = _author.userName;
    Object.assign(_dmNNTuyendung, model);
    let _entity: TblDmNganh = await this.uow
      .TbDmNganhRepo()
      .getOne()
      .where((x) => x.nganhId)
      .equal(nganhId)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (model.manhom) {
      let _checkMaNhom = await this.uow
        .TbDmNhomNganhRepo()
        .getOne()
        .where((x) => x.ma)
        .equal(model.manhom);
      if (!_checkMaNhom) {
        throw new HttpException(
          {
            message: 'Mã nhóm không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNNTuyendung.manhom = model.manhom.toUpperCase();
      }
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmNNTuyendung);

    try {
      await this.uow.TbDmNganhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmNNTuyendung(id): Promise<any> {
    const _entity: TblDmNganh = await this.uow
      .TbDmNganhRepo()
      .getOne()
      .where((x) => x.nganhId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmNganhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmNNKinhte(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmNNKinhteRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenNganhKt LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('idNkt', 'tenNganhKt', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmNNKinhte(model: CreateDmNNKinhteDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNNKinhte: TblDmNganhKinhTe = new TblDmNganhKinhTe();
    _dmNNKinhte.createdBy = _author.userName;
    _dmNNKinhte.modifiredBy = _author.userName;
    Object.assign(_dmNNKinhte, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmNNKinhteRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, ttTgLamviec) => Math.max(max, ttTgLamviec.displayOrder),
        0,
      );
      _dmNNKinhte.displayOrder = largestValue + 1;
    } else {
      _dmNNKinhte.displayOrder = model.displayOrder;
    }
    _dmNNKinhte.tenNganhKt = model.tenNganhKt;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmNNKinhte.status = model.status;
    if (model.manhom) {
      let _checkMaNhom = await this.uow
        .TbDmNhomNganhRepo()
        .getOne()
        .where((x) => x.ma)
        .equal(model.manhom);
      if (!_checkMaNhom) {
        throw new HttpException(
          {
            message: 'Mã nhóm không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNNKinhte.manhom = model.manhom.toUpperCase();
      }
    }
    if (model.idNkt) {
      let _checkId = await this.uow
        .TbDmNNKinhteRepo()
        .getOne()
        .where((x) => x.idNkt)
        .equal(model.idNkt);
      if (_checkId) {
        throw new HttpException(
          {
            message: 'ID đã tồn tại trên hệ thống',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNNKinhte.idNkt = model.idNkt?.toUpperCase();
      }
    }
    // return _dmNNKinhte;
    try {
      const res = await this.uow.TbDmNNKinhteRepo().create(_dmNNKinhte);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(
        {
          message: 'ID vượt quá số kí tự cho phép (4)',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
      // throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  async editDmNNKinhte(idNkt, model: EditDmNNKinhteDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNNKinhte: TblDmNganhKinhTe = new TblDmNganhKinhTe();
    _dmNNKinhte.createdBy = _author.userName;
    _dmNNKinhte.modifiredBy = _author.userName;
    Object.assign(_dmNNKinhte, model);
    let _entity: TblDmNganhKinhTe = await this.uow
      .TbDmNNKinhteRepo()
      .getOne()
      .where((x) => x.idNkt)
      .equal(idNkt)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy nhóm',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    if (model.manhom) {
      let _checkMaNhom = await this.uow
        .TbDmNhomNganhRepo()
        .getOne()
        .where((x) => x.ma)
        .equal(model.manhom);
      if (!_checkMaNhom) {
        throw new HttpException(
          {
            message: 'Mã nhóm không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNNKinhte.manhom = model.manhom.toUpperCase();
      }
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmNNKinhte);

    try {
      await this.uow.TbDmNNKinhteRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmNNKinhte(id): Promise<any> {
    const _entity: TblDmNganhKinhTe = await this.uow
      .TbDmNNKinhteRepo()
      .getOne()
      .where((x) => x.idNkt)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmNNKinhteRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmNDaotaoNghe(model?: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmNDaotaoNgheRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.nnTen LIKE N'%${formattedSearch}%'`);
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

  async addDmNDaotaoNghe(model: CreateDmNDaotaoNgheDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNDaotaoNghe: TblDmNgheDaoTao = new TblDmNgheDaoTao();
    _dmNDaotaoNghe.createdBy = _author.userName;
    _dmNDaotaoNghe.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, ttTgLamviec) => Math.max(max, ttTgLamviec.displayOrder),
        0,
      );
      _dmNDaotaoNghe.displayOrder = largestValue + 1;
    } else {
      _dmNDaotaoNghe.displayOrder = model.displayOrder;
    }
    _dmNDaotaoNghe.nnTen = model.nnTen;
    _dmNDaotaoNghe.summary = model.summary;
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmNDaotaoNghe.status = model.status;
    if (model.bachoc) {
      let _checkBachoc = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getOne()
        .where((x) => x.idBacHoc)
        .equal(model.bachoc);
      if (!_checkBachoc) {
        throw new HttpException(
          {
            message: 'Bậc học không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNDaotaoNghe.bachoc = model.bachoc.toUpperCase();
      }
    }
    // return _dmNDaotaoNghe;
    try {
      const res = await this.uow.TbDmNDaotaoNgheRepo().create(_dmNDaotaoNghe);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmNDaotaoNghe(
    id,
    model: EditDmNDaotaoNgheDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNDaotaoNghe: TblDmNgheDaoTao = new TblDmNgheDaoTao();
    _dmNDaotaoNghe.createdBy = _author.userName;
    _dmNDaotaoNghe.modifiredBy = _author.userName;
    Object.assign(_dmNDaotaoNghe, model);
    let _entity: TblDmNgheDaoTao = await this.uow
      .TbDmNDaotaoNgheRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy nhóm Đào tạo nghề',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    if (model.bachoc) {
      let _checkBachoc = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getOne()
        .where((x) => x.idBacHoc)
        .equal(model.bachoc);
      if (!_checkBachoc) {
        throw new HttpException(
          {
            message: 'Bậc học không tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNDaotaoNghe.bachoc = model.bachoc.toUpperCase();
      }
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmNDaotaoNghe);

    try {
      await this.uow.TbDmNDaotaoNgheRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmNDaotaoNghe(id): Promise<any> {
    const _entity: TblDmNgheDaoTao = await this.uow
      .TbDmNDaotaoNgheRepo()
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
      await this.uow.TbDmNDaotaoNgheRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmBacHocDaotao(model?: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmBacHocDaotaoRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.description LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('idBacHoc', 'description', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmBacHocDaotao(
    model: CreateDmBacHocDaotaoDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmBachocDaotao: TblDmBacMonDaoTao = new TblDmBacMonDaoTao();
    _dmBachocDaotao.createdBy = _author.userName;
    _dmBachocDaotao.modifiredBy = _author.userName;
    Object.assign(_dmBachocDaotao, model);
    if (!model.ordinalNumbers) {
      let getLength = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getAll()
        .orderBy((x) => x.ordinalNumbers);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.ordinalNumbers),
        0,
      );
      _dmBachocDaotao.ordinalNumbers = largestValue + 1;
    } else {
      _dmBachocDaotao.ordinalNumbers = model.ordinalNumbers;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmBachocDaotao.status = model.status;
    _dmBachocDaotao.idNhom = model?.idNhom || 'KHAC';
    if (model.idBacHoc) {
      let _checkBachoc = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getOne()
        .where((x) => x.idBacHoc)
        .equal(model.idBacHoc?.toUpperCase());
      if (_checkBachoc) {
        throw new HttpException(
          {
            message: 'Bậc học đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmBachocDaotao.idBacHoc = model.idBacHoc.toUpperCase();
      }
    }
    // return _dmBachocDaotao;
    try {
      const res = await this.uow.TbDmBacHocDaotaoRepo().create(_dmBachocDaotao);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmBacHocDaotao(
    id,
    model: EditDmBacHocDaotaoDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNDaotaoNghe: TblDmBacMonDaoTao = new TblDmBacMonDaoTao();
    _dmNDaotaoNghe.createdBy = _author.userName;
    _dmNDaotaoNghe.modifiredBy = _author.userName;
    Object.assign(_dmNDaotaoNghe, model);
    let _entity: TblDmBacMonDaoTao = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idBacHoc)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Bậc học Đào tạo',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmNDaotaoNghe);

    try {
      await this.uow.TbDmBacHocDaotaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmBacHocDaotao(id): Promise<any> {
    const _entity: TblDmBacMonDaoTao = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idBacHoc)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmBacHocDaotaoRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmCapdoNghenghiepAll(model: GetLevelJobAllDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmCapdoNghenghiepRepo()
        .createQueryBuilder('capdo');
      // .where('capdo.level1 > :level', { level: 0 });
      const totalQuery = await query.getCount();
      if (
        search !== undefined &&
        search !== null &&
        search !== ' ' &&
        search !== ''
      ) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`capdo.ten LIKE N'%${formattedSearch}%'`);
      }
      if (limit) {
        query = query.skip(offset).take(limit);
      }
      const _data = await query.orderBy('capdo.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('id', 'ten', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmCapdoNghenghiep(model: GetLevelJobDto): Promise<any> {
    const { level, id, limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmCapdoNghenghiepRepo()
        .createQueryBuilder('capdo')
        .where('capdo.level1 > :level', { level: 0 });
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`capdo.ten LIKE N'%${formattedSearch}%'`);
      }
      let KXD = await this.uow.TbDmCapdoNghenghiepRepo().getById(0);
      if (!level || level === 1) {
        query = query
          .where('capdo.level2 = 0 OR capdo.level2 IS NULL')
          .orderBy('capdo.id', 'ASC');
      }
      if (id) {
        let entity = await this.uow
          .TbDmCapdoNghenghiepRepo()
          .createQueryBuilder('capdo')
          .where('capdo.id = :id', { id })
          .getOne();
        if (!entity) {
          return new HttpException('Error: NOT FOUND', HttpStatus.NOT_FOUND);
        }
        if (level === 2) {
          query = query.where(
            'capdo.level1 = :level1 AND capdo.level2 > 0 AND capdo.level4 IS NULL AND (capdo.level3 IS NULL OR capdo.level3 = 0 OR capdo.level3 = capdo.level2 * 10)',
            {
              level1: entity.level1,
            },
          );
        } else if (level === 3) {
          query = query.andWhere(
            'capdo.level2 = :level2 AND (capdo.level3 = 0 OR capdo.level3 = capdo.level2 * 10 OR capdo.level3 IS NOT NULL) AND (capdo.level4 IS NULL OR capdo.level4 = capdo.level3 * 10)',
            { level2: entity.level2 },
          );
        } else if (level === 4) {
          query = query.andWhere(
            'capdo.level3 = :level3 AND capdo.level4 IS NOT NULL',
            {
              level3: entity.level3,
            },
          );
        }
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('capdo.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      let kxdExists = _data.some((item) => item.id === 0);
      if (!kxdExists && page == 1) {
        _data.unshift(KXD);
      }
      return {
        data: convertDataId('id', 'ten', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmCapdoNghenghiep(
    model: DmCapdoNghenghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmCapnghe: TblDmCapnghe = new TblDmCapnghe();
    _dmCapnghe.createdBy = _author.userName;
    _dmCapnghe.modifiredBy = _author.userName;
    Object.assign(_dmCapnghe, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmCapdoNghenghiepRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmCapnghe.displayOrder = largestValue + 1;
    } else {
      _dmCapnghe.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmCapnghe.status = model.status;
    if (model.ten) {
      let _checkBachoc = await this.uow
        .TbDmCapdoNghenghiepRepo()
        .getOne()
        .where((x) => x.ten)
        .equal(model.ten);
      if (_checkBachoc) {
        throw new HttpException(
          {
            message: 'Cấp độ đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmCapnghe.ten = model.ten;
      }
    }
    // return _dmCapnghe;
    try {
      const res = await this.uow.TbDmCapdoNghenghiepRepo().create(_dmCapnghe);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmCapdoNghenghiep(
    id,
    model: DmCapdoNghenghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmCapnghe: TblDmCapnghe = new TblDmCapnghe();
    _dmCapnghe.createdBy = _author.userName;
    _dmCapnghe.modifiredBy = _author.userName;
    Object.assign(_dmCapnghe, model);
    let _entity: TblDmCapnghe = await this.uow
      .TbDmCapdoNghenghiepRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Cấp độ Nghề nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmCapnghe);

    try {
      await this.uow.TbDmCapdoNghenghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmCapdoNghenghiep(id): Promise<any> {
    const _entity: TblDmCapnghe = await this.uow
      .TbDmCapdoNghenghiepRepo()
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
      await this.uow.TbDmCapdoNghenghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Chuyen nganh
  async getDmchuyennganh(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmchuyennganhRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.ten LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('ma', 'ten', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmchuyennganh(model: CreateDmchuyennganhDto): Promise<any> {
    const _dmCapnghe: TblDmchuyennganh = new TblDmchuyennganh();
    Object.assign(_dmCapnghe, model);
    if (!model.sott) {
      let getLength = await this.uow
        .TbDmchuyennganhRepo()
        .getAll()
        .orderBy((x) => x.sott);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _dmCapnghe.sott = largestValue + 1;
    } else {
      _dmCapnghe.sott = model.sott;
    }
    if (typeof model.show === 'string') {
      model.show = model.show === 'true';
    }
    _dmCapnghe.show = model.show;
    let _checkBachoc = await this.uow
      .TbDmchuyennganhRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(model.ma);
    if (_checkBachoc) {
      throw new HttpException(
        {
          message: 'Chuyên ngành đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmchuyennganhRepo().create(_dmCapnghe);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmchuyennganh(id, model: EditDmchuyennganhDto): Promise<any> {
    const _dmCapnghe: TblDmchuyennganh = new TblDmchuyennganh();
    Object.assign(_dmCapnghe, model);
    let _entity: TblDmchuyennganh = await this.uow
      .TbDmchuyennganhRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Chuyên ngành',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmCapnghe);

    try {
      await this.uow.TbDmchuyennganhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmchuyennganh(id): Promise<any> {
    const _entity: TblDmchuyennganh = await this.uow
      .TbDmchuyennganhRepo()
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
      await this.uow.TbDmchuyennganhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Nguon viec lam
  async getDmNguonViecLam(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmNguonViecLamRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenNguonVlt LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maNguonVlt', 'tenNguonVlt', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmNguonViecLam(
    model: CreateDmNguonViecLamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNguonvieclam: TblDmNguonViecLam = new TblDmNguonViecLam();
    _dmNguonvieclam.createdBy = _author.userName;
    _dmNguonvieclam.modifiredBy = _author.userName;
    Object.assign(_dmNguonvieclam, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmNguonViecLamRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmNguonvieclam.displayOrder = largestValue + 1;
    } else {
      _dmNguonvieclam.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmNguonvieclam.status = model.status;
    if (model.maNguonVlt) {
      let _checkBachoc = await this.uow
        .TbDmNguonViecLamRepo()
        .getOne()
        .where((x) => x.maNguonVlt)
        .equal(model.maNguonVlt);
      if (_checkBachoc) {
        throw new HttpException(
          {
            message: 'Nguồn việc làm đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNguonvieclam.maNguonVlt = model.maNguonVlt;
      }
    }
    // return _dmNguonvieclam;
    try {
      const res = await this.uow.TbDmNguonViecLamRepo().create(_dmNguonvieclam);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmNguonViecLam(
    id,
    model: EditDmNguonViecLamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmCapnghe: TblDmNguonViecLam = new TblDmNguonViecLam();
    _dmCapnghe.createdBy = _author.userName;
    _dmCapnghe.modifiredBy = _author.userName;
    Object.assign(_dmCapnghe, model);
    let _entity: TblDmNguonViecLam = await this.uow
      .TbDmNguonViecLamRepo()
      .getOne()
      .where((x) => x.maNguonVlt)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Nguồn việc làm',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmCapnghe);

    try {
      await this.uow.TbDmNguonViecLamRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmNguonViecLam(id): Promise<any> {
    const _entity: TblDmNguonViecLam = await this.uow
      .TbDmNguonViecLamRepo()
      .getOne()
      .where((x) => x.maNguonVlt)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmNguonViecLamRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Nguon thu thap
  async getDmNguonThuThap(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmNguonThuThapRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenNguonThuThap LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      const data = convertDataId('idNguonThuThap', 'tenNguonThuThap', _data);
      return {
        data,
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmNguonThuThap(
    model: CreateDmNguonThuThapDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmNguonthuthap: TblDmNguonThuThap = new TblDmNguonThuThap();
    _dmNguonthuthap.createdBy = _author.userName;
    _dmNguonthuthap.modifiredBy = _author.userName;
    Object.assign(_dmNguonthuthap, model);
    if (!model.displayOrder) {
      let getLength = await this.uow.TbDmNguonThuThapRepo().getAll();
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmNguonthuthap.displayOrder = largestValue + 1;
    } else {
      _dmNguonthuthap.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmNguonthuthap.status = model.status;
    if (model.idNguonThuThap) {
      let _check = await this.uow
        .TbDmNguonThuThapRepo()
        .getOne()
        .where((x) => x.idNguonThuThap)
        .equal(model.idNguonThuThap);
      if (_check) {
        throw new HttpException(
          {
            message: 'Nguồn thu thập đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmNguonthuthap.idNguonThuThap = model.idNguonThuThap;
      }
    }
    // return _dmNguonthuthap;
    try {
      const res = await this.uow.TbDmNguonThuThapRepo().create(_dmNguonthuthap);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmNguonThuThap(
    id,
    model: EditDmNguonThuThapDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmCapnghe: TblDmNguonThuThap = new TblDmNguonThuThap();
    _dmCapnghe.createdBy = _author.userName;
    _dmCapnghe.modifiredBy = _author.userName;
    Object.assign(_dmCapnghe, model);
    let _entity: TblDmNguonThuThap = await this.uow
      .TbDmNguonThuThapRepo()
      .getOne()
      .where((x) => x.idNguonThuThap)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Nguồn Thu thập',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmCapnghe);

    try {
      await this.uow.TbDmNguonThuThapRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmNguonThuThap(id): Promise<any> {
    const _entity: TblDmNguonThuThap = await this.uow
      .TbDmNguonThuThapRepo()
      .getOne()
      .where((x) => x.idNguonThuThap)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmNguonThuThapRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Dan toc
  async getDmDanToc(model?: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmDanTocRepo().createQueryBuilder('x');

      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenDt LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('idDt', 'tenDt', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmDanToc(model: DmDanTocDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDantoc: TblDmDanToc = new TblDmDanToc();
    _dmDantoc.createdBy = _author.userName;
    _dmDantoc.modifiredBy = _author.userName;
    Object.assign(_dmDantoc, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmDanTocRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmDantoc.displayOrder = largestValue + 1;
    } else {
      _dmDantoc.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmDantoc.status = model.status;
    if (model.tenDt) {
      let _check = await this.uow
        .TbDmDanTocRepo()
        .getOne()
        .where((x) => x.tenDt)
        .equal(model.tenDt);
      if (_check) {
        throw new HttpException(
          {
            message: 'Dân tộc đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmDantoc.tenDt = model.tenDt;
      }
    }
    // return _dmDantoc;
    try {
      const res = await this.uow.TbDmDanTocRepo().create(_dmDantoc);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmDanToc(id, model: DmDanTocDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmDantoc: TblDmDanToc = new TblDmDanToc();
    _dmDantoc.createdBy = _author.userName;
    _dmDantoc.modifiredBy = _author.userName;
    Object.assign(_dmDantoc, model);
    let _entity: TblDmDanToc = await this.uow
      .TbDmDanTocRepo()
      .getOne()
      .where((x) => x.idDt)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Dân tộc',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmDantoc);

    try {
      await this.uow.TbDmDanTocRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmDanToc(id): Promise<any> {
    const _entity: TblDmDanToc = await this.uow
      .TbDmDanTocRepo()
      .getOne()
      .where((x) => x.idDt)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmDanTocRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Ton giao
  async getDmTongiao(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTongiaoRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();

      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenTg LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('idTg', 'tenTg', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmTongiao(model: DmTongiaoDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTongiao: TblDmTongiao = new TblDmTongiao();
    _dmTongiao.createdBy = _author.userName;
    _dmTongiao.modifiredBy = _author.userName;
    Object.assign(_dmTongiao, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTongiaoRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmTongiao.displayOrder = largestValue + 1;
    } else {
      _dmTongiao.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTongiao.status = model.status;
    if (model.tenTg) {
      let _check = await this.uow
        .TbDmTongiaoRepo()
        .getOne()
        .where((x) => x.tenTg)
        .equal(model.tenTg);
      if (_check) {
        throw new HttpException(
          {
            message: 'Tôn giáo đã tồn tại',
            status: HttpStatus.BAD_REQUEST,
          },
          HttpStatus.BAD_REQUEST,
        );
      } else {
        _dmTongiao.tenTg = model.tenTg;
      }
    }
    try {
      const res = await this.uow.TbDmTongiaoRepo().create(_dmTongiao);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmTongiao(id, model: DmTongiaoDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTongiao: TblDmTongiao = new TblDmTongiao();
    _dmTongiao.createdBy = _author.userName;
    _dmTongiao.modifiredBy = _author.userName;
    Object.assign(_dmTongiao, model);
    let _entity: TblDmTongiao = await this.uow
      .TbDmTongiaoRepo()
      .getOne()
      .where((x) => x.idTg)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Tôn giáo',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmTongiao);

    try {
      await this.uow.TbDmTongiaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmTongiao(id): Promise<any> {
    const _entity: TblDmTongiao = await this.uow
      .TbDmTongiaoRepo()
      .getOne()
      .where((x) => x.idTg)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTongiaoRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Quoc gia
  async getDmQuocGia(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmQuocGiaRepo()
        .createQueryBuilder('x')
        .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query
          .where(`x.tenQuocGia LIKE N'%${formattedSearch}%'`)
          .orWhere(`x.maQuocGia LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maQuocGia', 'tenQuocGia', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmQuocGia(model: CreateDmQuocGiaDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmQuocGia: TblDmQuocGia = new TblDmQuocGia();
    _dmQuocGia.createdBy = _author.userName;
    _dmQuocGia.modifiredBy = _author.userName;
    const body: any = model;
    Object.assign(_dmQuocGia, body);
    let getLength = await this.uow.TbDmQuocGiaRepo().getAll().count();
    if (!body.displayOrder) {
      _dmQuocGia.displayOrder = getLength + 1;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _dmQuocGia.status = body.status;
    _dmQuocGia.maQuocGia = getLength + 1;
    let _checkID = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.maQuocGia)
      .equal(_dmQuocGia.maQuocGia);
    while (_checkID) {
      _dmQuocGia.maQuocGia = _dmQuocGia.maQuocGia + 1;
      _checkID = await this.uow
        .TbDmQuocGiaRepo()
        .getOne()
        .where((x) => x.maQuocGia)
        .equal(_dmQuocGia.maQuocGia);
    }
    let _check = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.tenQuocGia)
      .equal(_dmQuocGia.tenQuocGia)
      .or((x) => x.viettat)
      .equal(_dmQuocGia.viettat);
    if (_check) {
      throw new HttpException(
        {
          message: 'Mã hoặc Tên Quốc gia đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const queryBuilder = this.uow.TbDmQuocGiaRepo().createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmQuocGia).values(_dmQuocGia);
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

  async editDmQuocGia(id, model: EditDmQuocGiaDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmQuocGia: TblDmQuocGia = new TblDmQuocGia();
    _dmQuocGia.createdBy = _author.userName;
    _dmQuocGia.modifiredBy = _author.userName;
    Object.assign(_dmQuocGia, model);
    let _entity: TblDmQuocGia = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.maQuocGia)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Quốc Gia',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmQuocGia);

    try {
      await this.uow.TbDmQuocGiaRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmQuocGia(id): Promise<any> {
    const _entity: TblDmQuocGia = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.maQuocGia)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmQuocGiaRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Hành Chỉnh
  async getDmTinh(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTinhRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tentinh LIKE N'%${formattedSearch}%'`);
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

  async getDmTinhMoi(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.DmtinhmoiRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tentinh LIKE N'%${formattedSearch}%'`);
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

  async addDmTinh(model: CreateDmTinhDto): Promise<any> {
    const _dmTinh: TblDmTinh = new TblDmTinh();
    Object.assign(_dmTinh, model);
    if (!model.DisplayOrder) {
      let getLength = await this.uow.TbDmTinhRepo().getAll();

      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.DisplayOrder),
        0,
      );
      _dmTinh.DisplayOrder = largestValue + 1;
    } else {
      _dmTinh.DisplayOrder = model.DisplayOrder;
    }
    if (typeof model.show === 'string') {
      model.show = model.show === 'true';
    }
    _dmTinh.show = model.show;
    let _checkTinh = await this.uow
      .TbDmTinhRepo()
      .getOne()
      .where((x) => x.matinh)
      .equal(model.matinh);
    if (_checkTinh) {
      throw new HttpException(
        {
          message: 'Mã Tỉnh đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmTinhRepo().create(_dmTinh);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmTinh(id, model: EditDmTinhDto): Promise<any> {
    const _dmTinh: TblDmTinh = new TblDmTinh();
    Object.assign(_dmTinh, model);
    let _entity: TblDmTinh = await this.uow
      .TbDmTinhRepo()
      .getOne()
      .where((x) => x.matinh)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mã Tỉnh',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmTinh);

    try {
      await this.uow.TbDmTinhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmTinh(id): Promise<any> {
    const _entity: TblDmTinh = await this.uow
      .TbDmTinhRepo()
      .getOne()
      .where((x) => x.matinh)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTinhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Huyen
  async getDmHuyen(model?: GetHuyenDto): Promise<any> {
    const { matinh, page, limit, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      const transformData = (data) => {
        return data.map((item) => {
          const { matinh, ...rest } = item;
          const { huyen, tentinh, ...tinhRest } = matinh;
          return {
            ...rest,
            // tinh: {
            //   ...tinhRest,
            // },
            tentinh: tentinh || null,
          };
        });
      };
      let query = this.uow
        .TbDmHuyenRepo()
        .createQueryBuilder('huyen')
        .leftJoinAndSelect('huyen.matinh', 'tinh');
      const totalQuery = await query.getCount();

      if (matinh) {
        query = query.where(`huyen.matinh =:matinh`, { matinh });
      }
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.andWhere(
          `(huyen.tenhuyen LIKE N'%${formattedSearch}%' OR tinh.tentinh LIKE N'%${formattedSearch}%')`,
        );
      }
      query = query.skip(offset).take(limit || 100);
      const count = await query.getCount();
      const _data = await query.getMany();
      return {
        data: transformData(_data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    // try {
    //   let _data = await this.uow
    //     .TbDmHuyenRepo()
    //     .getAll()
    //     .orderBy((x) => x.sott);
    //   return {
    //     // data: convertDataId('mahuyen', 'tenhuyen', _data),
    //     data: _data,
    //   };
    // } catch (error) {
    //   throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR)
    // }
  }

  async addDmHuyen(model: CreateDmHuyenDto): Promise<any> {
    const _dmHuyen: TblDmHuyen = new TblDmHuyen();
    Object.assign(_dmHuyen, model);
    if (!model.sott) {
      let getLength = await this.uow
        .TbDmHuyenRepo()
        .getAll()
        .orderBy((x) => x.sott);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _dmHuyen.sott = largestValue + 1;
    } else {
      _dmHuyen.sott = model.sott;
    }
    if (typeof model.show === 'string') {
      model.show = model.show === 'true';
    }
    _dmHuyen.show = model.show;
    let _checkTinh = await this.uow
      .TbDmHuyenRepo()
      .getOne()
      .where((x) => x.mahuyen)
      .equal(model.mahuyen);
    if (_checkTinh) {
      throw new HttpException(
        {
          message: 'Mã Huyện đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmHuyenRepo().create(_dmHuyen);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmHuyen(id, model: EditDmHuyenDto): Promise<any> {
    const _dmHuyen: TblDmHuyen = new TblDmHuyen();
    Object.assign(_dmHuyen, model);
    let _entity: TblDmHuyen = await this.uow
      .TbDmHuyenRepo()
      .getOne()
      .where((x) => x.mahuyen)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mã Huyện',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmHuyen);

    try {
      await this.uow.TbDmHuyenRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmHuyen(id): Promise<any> {
    const _entity: TblDmHuyen = await this.uow
      .TbDmHuyenRepo()
      .getOne()
      .where((x) => x.mahuyen)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmHuyenRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Thon buon
  async getDmThon(model: GetDmThonDto): Promise<any> {
    // async getDmThon(model: GetDmThonDto): Promise<any> {

    const { maxa, search } = model;
    const transformData = (data) => {
      return data.map((item) => {
        const { maxa, ...rest } = item;
        const { mahuyen, ...xaRest } = maxa || null;
        const { matinh, ...huyenRest } = mahuyen || null;

        return {
          ...rest,
          xa: {
            ...xaRest,
            huyen: {
              ...huyenRest,
              tinh: matinh,
            },
          },
        };
      });
    };
    try {
      let query = this.uow
        .TbDmThonRepo()
        .createQueryBuilder('thon')
        .leftJoinAndSelect('thon.maxa', 'xa')
        .leftJoinAndSelect('xa.mahuyen', 'huyen')
        .leftJoinAndSelect('huyen.matinh', 'tinh');
      if (maxa) {
        query = query.where('thon.maxa = :maxa', { maxa });
      }
      const _data = await query.getMany();
      return {
        data: transformData(_data),
        // data: _data,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmThon(model: CreateDmThonDto): Promise<any> {
    const _dmThon: TblDmThon = new TblDmThon();
    Object.assign(_dmThon, model);
    if (!model.sott) {
      let getLength = await this.uow
        .TbDmThonRepo()
        .getAll()
        .orderBy((x) => x.sott);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _dmThon.sott = largestValue + 1;
    } else {
      _dmThon.sott = model.sott;
    }
    if (typeof model.show === 'string') {
      model.show = model.show === 'true';
    }
    _dmThon.show = model.show;
    let _checkThon = await this.uow
      .TbDmThonRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(model.ma);
    if (_checkThon) {
      throw new HttpException(
        {
          message: 'Mã Thôn đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    _dmThon.ma = _dmThon.maxa + _dmThon.ma;
    try {
      const res = await this.uow.TbDmThonRepo().create(_dmThon);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmThon(id, model: EditDmThonDto): Promise<any> {
    const _dmThon: TblDmThon = new TblDmThon();
    Object.assign(_dmThon, model);
    let _entity: TblDmThon = await this.uow
      .TbDmThonRepo()
      .getOne()
      .where((x) => x.ma)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mã Thôn',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmThon);

    try {
      await this.uow.TbDmThonRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmThon(id): Promise<any> {
    const _entity: TblDmThon = await this.uow
      .TbDmThonRepo()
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
      await this.uow.TbDmThonRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // XA
  async getDmXa(model: GetDmXaDto): Promise<any> {
    const { page, limit, search, mahuyen, status } = model;
    let offset = (page - 1) * limit || 0;
    const transformData = (data) => {
      return data.map((item) => {
        const { mahuyen, ...rest } = item;
        const { matinh, tenhuyen, ...huyenRest } = mahuyen || {};
        const { tentinh, ...tinhRest } = matinh || {};
        return {
          ...rest,
          mahuyen: mahuyen?.mahuyen || null,
          tenhuyen: tenhuyen || null,
          tentinh: tentinh || null,
        };
      });
    };
    try {
      let query = this.uow
        .TbDmXaRepo()
        .createQueryBuilder('xa')
        .leftJoinAndSelect('xa.mahuyen', 'huyen')
        .leftJoinAndSelect('huyen.matinh', 'tinh');
      let totalQuery = await query.getCount();
      if (search) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`xa.tenxa LIKE N'%${formattedSearch}%'`);
        // .orWhere('huyen.tenhuyen LIKE N\'%\' + :search + \'%\'', { search: formattedSearch })
        // .orWhere('tinh.tentinh LIKE N\'%\' + :search + \'%\'', { search: formattedSearch });
      }

      if (mahuyen) {
        query = query.andWhere('huyen.mahuyen = :mahuyen', { mahuyen });
      }
      if (typeof status !== 'undefined') {
        query = query.andWhere('xa.show = :status', { status });
      }
      query = query.skip(offset).take(limit || 200);
      const _data = await query.getMany();
      return {
        data: transformData(_data),
        page: offset || 1,
        limit: limit,
        total: await query.getCount(),
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async getDmXaMoi(model: GetDmXaMoiDto): Promise<any> {
    const { page, limit, search, matinh, status } = model;
    let offset = (page - 1) * limit || 0;
    const transformData = (data) => {
      return data.map((item) => {
        const { tentinh, idTinh, ...rest } = item;
        return {
          ...rest,
          idTinh, // giữ nguyên idTinh nếu cần
          tentinh: tentinh || idTinh?.tentinh || null,
        };
      });
    };
    try {
      let query = this.uow
        .DmxamoiRepo()
        .createQueryBuilder('xa')
        .leftJoinAndSelect('xa.idTinh', 'tinh');
      let totalQuery = await query.getCount();
      if (search) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`xa.tenxa LIKE N'%${formattedSearch}%'`);
        // .orWhere('huyen.tenhuyen LIKE N\'%\' + :search + \'%\'', { search: formattedSearch })
        // .orWhere('tinh.tentinh LIKE N\'%\' + :search + \'%\'', { search: formattedSearch });
      }

      if (matinh) {
        query = query.andWhere('tinh.code = :matinh', { matinh });
      }
      if (typeof status !== 'undefined') {
        query = query.andWhere('xa.show = :status', { status });
      }
      query = query.skip(offset).take(limit || 200);
      const _data = await query.getMany();
      return {
        data: transformData(_data),
        page: offset || 1,
        limit: limit,
        total: await query.getCount(),
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmXa(model: CreateDmXanDto): Promise<any> {
    const _dmXa: TblDmXa = new TblDmXa();
    Object.assign(_dmXa, model);
    if (!model.sott) {
      let getLength = await this.uow
        .TbDmXaRepo()
        .getAll()
        .orderBy((x) => x.sott);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _dmXa.sott = largestValue + 1;
    } else {
      _dmXa.sott = model.sott;
    }
    if (typeof model.show === 'string') {
      model.show = model.show === 'true';
    }
    _dmXa.show = model.show;
    let _checkXa = await this.uow
      .TbDmXaRepo()
      .getOne()
      .where((x) => x.maxa)
      .equal(model.maxa);
    if (_checkXa) {
      throw new HttpException(
        {
          message: 'Mã Xã đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmXaRepo().create(_dmXa);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmXa(id, model: EditDmXanDto): Promise<any> {
    const _dmXa: TblDmXa = new TblDmXa();
    Object.assign(_dmXa, model);
    let _entity: TblDmXa = await this.uow
      .TbDmXaRepo()
      .getOne()
      .where((x) => x.maxa)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mã Xã',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmXa);

    try {
      await this.uow.TbDmXaRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmXa(id): Promise<any> {
    const _entity: TblDmXa = await this.uow
      .TbDmXaRepo()
      .getOne()
      .where((x) => x.maxa)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmXaRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Ttrinh do hoc van
  async getDmTDVanhoa(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTDVanhoaRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.hocvanTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('hocvanId', 'hocvanTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmTDVanhoa(model: DmTDVanhoaDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDVanhoa: TblDmTrinhDoHocVanDtn = new TblDmTrinhDoHocVanDtn();
    _dmTDVanhoa.createdBy = _author.userName;
    _dmTDVanhoa.modifiredBy = _author.userName;
    Object.assign(_dmTDVanhoa, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTDVanhoaRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmTDVanhoa.displayOrder = largestValue + 1;
    } else {
      _dmTDVanhoa.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTDVanhoa.status = model.status;
    let _check = await this.uow
      .TbDmTDVanhoaRepo()
      .getOne()
      .where((x) => x.hocvanTen)
      .equal(model.hocvanTen);
    if (_check) {
      throw new HttpException(
        {
          message: 'Trình độ Văn hoá đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmTDVanhoaRepo().create(_dmTDVanhoa);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmTDVanhoa(id, model: DmTDVanhoaDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDVanhoa: TblDmTrinhDoHocVanDtn = new TblDmTrinhDoHocVanDtn();
    _dmTDVanhoa.createdBy = _author.userName;
    _dmTDVanhoa.modifiredBy = _author.userName;
    Object.assign(_dmTDVanhoa, model);
    let _entity: TblDmTrinhDoHocVanDtn = await this.uow
      .TbDmTDVanhoaRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Trình độ Văn hoá',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmTDVanhoa);

    try {
      await this.uow.TbDmTDVanhoaRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmTDVanhoa(id): Promise<any> {
    const _entity: TblDmTrinhDoHocVanDtn = await this.uow
      .TbDmTDVanhoaRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTDVanhoaRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Ttrinh do hoc van
  async getDmTDHocvan(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTDHocvanRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.hocvanTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('hocvanId', 'hocvanTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmTDHocvan(model: DmTDHocvanDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDHocvan: TblDmTrinhDoHocVan = new TblDmTrinhDoHocVan();
    _dmTDHocvan.createdBy = _author.userName;
    _dmTDHocvan.modifiredBy = _author.userName;
    Object.assign(_dmTDHocvan, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTDHocvanRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmTDHocvan.displayOrder = largestValue + 1;
    } else {
      _dmTDHocvan.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTDHocvan.status = model.status;
    let _check = await this.uow
      .TbDmTDHocvanRepo()
      .getOne()
      .where((x) => x.hocvanTen)
      .equal(model.hocvanTen);
    if (_check) {
      throw new HttpException(
        {
          message: 'Trình độ Học vấn đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmTDHocvanRepo().create(_dmTDHocvan);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmTDHocvan(id, model: DmTDHocvanDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDHocvan: TblDmTrinhDoHocVan = new TblDmTrinhDoHocVan();
    _dmTDHocvan.createdBy = _author.userName;
    _dmTDHocvan.modifiredBy = _author.userName;
    Object.assign(_dmTDHocvan, model);
    let _entity: TblDmTrinhDoHocVan = await this.uow
      .TbDmTDHocvanRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Trình độ Học vấn',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmTDHocvan);

    try {
      await this.uow.TbDmTDHocvanRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmTDHocvan(id): Promise<any> {
    const _entity: TblDmTrinhDoHocVan = await this.uow
      .TbDmTDHocvanRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTDHocvanRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Trinh do tin hoc
  async getDmTrinhDoTinHoc(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTDTinhocRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tdthTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('tdthId', 'tdthTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmTrinhDoTinHoc(
    model: CreateDmTrinhDoTinHocDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDTinhoc: TblDmTrinhDoTinHoc = new TblDmTrinhDoTinHoc();
    _dmTDTinhoc.createdBy = _author.userName;
    _dmTDTinhoc.modifiredBy = _author.userName;
    Object.assign(_dmTDTinhoc, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTDTinhocRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmTDTinhoc.displayOrder = largestValue + 1;
    } else {
      _dmTDTinhoc.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTDTinhoc.status = model.status;
    let _check = await this.uow
      .TbDmTDTinhocRepo()
      .getOne()
      .where((x) => x.tdthId)
      .equal(model.tdthId);

    if (_check) {
      throw new HttpException(
        {
          message: 'Trình độ Tin Học đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmTDTinhocRepo().create(_dmTDTinhoc);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmTrinhDoTinHoc(
    id,
    model: EditDmTrinhDoTinHocDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDTinhoc: TblDmTrinhDoTinHoc = new TblDmTrinhDoTinHoc();
    _dmTDTinhoc.createdBy = _author.userName;
    _dmTDTinhoc.modifiredBy = _author.userName;
    Object.assign(_dmTDTinhoc, model);
    let _entity: TblDmTrinhDoTinHoc = await this.uow
      .TbDmTDTinhocRepo()
      .getOne()
      .where((x) => x.tdthId)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Trình độ Tin Học',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmTDTinhoc);

    try {
      await this.uow.TbDmTDTinhocRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDmTrinhDoTinHoc(id): Promise<any> {
    const _entity: TblDmTrinhDoTinHoc = await this.uow
      .TbDmTDTinhocRepo()
      .getOne()
      .where((x) => x.tdthId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTDTinhocRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Trinhdo ngoai ngu
  async getDmTrinhDoNgoaiNgu(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmTrinhDoNgoaiNguRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tdnnTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('tdnnId', 'tdnnTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmTrinhDoNgoaiNgu(
    model: CreateDmTrinhDoNgoaiNguDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDNgoaingu: TblDmTrinhDoNgoaiNgu = new TblDmTrinhDoNgoaiNgu();
    _dmTDNgoaingu.createdBy = _author.userName;
    _dmTDNgoaingu.modifiredBy = _author.userName;
    Object.assign(_dmTDNgoaingu, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTrinhDoNgoaiNguRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmTDNgoaingu.displayOrder = largestValue + 1;
    } else {
      _dmTDNgoaingu.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmTDNgoaingu.status = model.status;
    let _check = await this.uow
      .TbDmTrinhDoNgoaiNguRepo()
      .getOne()
      .where((x) => x.tdnnId)
      .equal(model.tdnnId);

    if (_check) {
      throw new HttpException(
        {
          message: 'Trình độ Tin Học đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow
        .TbDmTrinhDoNgoaiNguRepo()
        .create(_dmTDNgoaingu);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmTrinhDoNgoaiNgu(
    id,
    model: EditDmTrinhDoNgoaiNguDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmTDNgoaingu: TblDmTrinhDoNgoaiNgu = new TblDmTrinhDoNgoaiNgu();
    _dmTDNgoaingu.createdBy = _author.userName;
    _dmTDNgoaingu.modifiredBy = _author.userName;
    Object.assign(_dmTDNgoaingu, model);
    let _entity: TblDmTrinhDoNgoaiNgu = await this.uow
      .TbDmTrinhDoNgoaiNguRepo()
      .getOne()
      .where((x) => x.tdnnId)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Trình độ Tin Học',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmTDNgoaingu);

    try {
      await this.uow.TbDmTrinhDoNgoaiNguRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmTrinhDoNgoaiNgu(id): Promise<any> {
    const _entity: TblDmTrinhDoNgoaiNgu = await this.uow
      .TbDmTrinhDoNgoaiNguRepo()
      .getOne()
      .where((x) => x.tdnnId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTrinhDoNgoaiNguRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Hinh thuc dao tao
  async getDmHinhThucDaoTao(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDmHinhThucDaoTaoRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.htdtTen LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('htdtId', 'htdtTen', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmHinhThucDaoTao(model: DmHinhThucDaoTaoDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDaotao: TblDmHinhThucDaoTao = new TblDmHinhThucDaoTao();
    _dmHTDaotao.createdBy = _author.userName;
    _dmHTDaotao.modifiredBy = _author.userName;
    Object.assign(_dmHTDaotao, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmHinhThucDaoTaoRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmHTDaotao.displayOrder = largestValue + 1;
    } else {
      _dmHTDaotao.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmHTDaotao.status = model.status;
    let _check = await this.uow
      .TbDmHinhThucDaoTaoRepo()
      .getOne()
      .where((x) => x.htdtTen)
      .equal(model.htdtTen);

    if (_check) {
      throw new HttpException(
        {
          message: 'Hình thức doanh nghiệp đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TbDmHinhThucDaoTaoRepo().create(_dmHTDaotao);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmHinhThucDaoTao(
    id,
    model: EditDmTrinhDoNgoaiNguDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDaotao: TblDmHinhThucDaoTao = new TblDmHinhThucDaoTao();
    _dmHTDaotao.createdBy = _author.userName;
    _dmHTDaotao.modifiredBy = _author.userName;
    Object.assign(_dmHTDaotao, model);
    let _entity: TblDmHinhThucDaoTao = await this.uow
      .TbDmHinhThucDaoTaoRepo()
      .getOne()
      .where((x) => x.htdtId)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Hình thức đào tạo',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmHTDaotao);

    try {
      await this.uow.TbDmHinhThucDaoTaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmHinhThucDaoTao(id): Promise<any> {
    const _entity: TblDmHinhThucDaoTao = await this.uow
      .TbDmHinhThucDaoTaoRepo()
      .getOne()
      .where((x) => x.htdtId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmHinhThucDaoTaoRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Hinh thuc doanh nghiep
  async getDmHinhThucDoanhNghiep(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search?.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tenHinhthuc LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      let _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('maHinhthuc', 'tenHinhthuc', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmHinhThucDoanhNghiep(
    model: DmHinhThucDoanhNghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDoanhnghiep: TblDmHinhThucDoanhNghiep =
      new TblDmHinhThucDoanhNghiep();
    _dmHTDoanhnghiep.createdBy = _author.userName;
    _dmHTDoanhnghiep.modifiredBy = _author.userName;
    const body: any = model;
    delete body.id;
    Object.assign(_dmHTDoanhnghiep, body);
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmHTDoanhnghiep.displayOrder = largestValue + 1;
    } else {
      _dmHTDoanhnghiep.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _dmHTDoanhnghiep.status = body.status;
    try {
      const queryBuilder = this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .createQueryBuilder('x');
      const query = queryBuilder
        .insert()
        .into(TblDmHinhThucDoanhNghiep)
        .values(_dmHTDoanhnghiep);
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
  async editDmHinhThucDoanhNghiep(
    id,
    model: DmHinhThucDoanhNghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDoanhnghiep: TblDmHinhThucDoanhNghiep =
      new TblDmHinhThucDoanhNghiep();
    _dmHTDoanhnghiep.createdBy = _author.userName;
    _dmHTDoanhnghiep.modifiredBy = _author.userName;
    Object.assign(_dmHTDoanhnghiep, model);
    let _entity: TblDmHinhThucDoanhNghiep = await this.uow
      .TbDmHinhThucDoanhNghiepRepo()
      .getOne()
      .where((x) => x.maHinhthuc)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Hình thức doanh nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmHTDoanhnghiep);

    try {
      await this.uow.TbDmHinhThucDoanhNghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmHinhThucDoanhNghiep(id): Promise<any> {
    const _entity: TblDmHinhThucDoanhNghiep = await this.uow
      .TbDmHinhThucDoanhNghiepRepo()
      .getOne()
      .where((x) => x.maHinhthuc)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmHinhThucDoanhNghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Loai hinh doanh nghiep
  async getDmLoaiHinhDoanhNghiep(): Promise<any> {
    try {
      let _data = await this.uow
        .TbDmLoaiHinhDoanhNghiepRepo()
        .getAll()
        .orderBy((x) => x.createdDate);
      return {
        data: convertDataId('idLhdn', 'tenLoaiHinh', _data),
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async addDmLoaiHinhDoanhNghiep(
    model: CreateDmLoaiHinhDoanhNghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDoanhnghiep: TblDmLoaiHinhDoanhNghiep =
      new TblDmLoaiHinhDoanhNghiep();
    _dmHTDoanhnghiep.createdBy = _author.userName;
    _dmHTDoanhnghiep.modifiredBy = _author.userName;
    Object.assign(_dmHTDoanhnghiep, model);
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmLoaiHinhDoanhNghiepRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _dmHTDoanhnghiep.displayOrder = largestValue + 1;
    } else {
      _dmHTDoanhnghiep.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _dmHTDoanhnghiep.status = model.status;
    let _check = await this.uow
      .TbDmLoaiHinhDoanhNghiepRepo()
      .getOne()
      .where((x) => x.tenLoaiHinh)
      .equal(model.tenLoaiHinh);

    if (_check) {
      throw new HttpException(
        {
          message: 'Loại hình Doanh nghiệp đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow
        .TbDmLoaiHinhDoanhNghiepRepo()
        .create(_dmHTDoanhnghiep);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDmLoaiHinhDoanhNghiep(
    id,
    model: EditDmLoaiHinhDoanhNghiepDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _dmHTDoanhnghiep: TblDmLoaiHinhDoanhNghiep =
      new TblDmLoaiHinhDoanhNghiep();
    _dmHTDoanhnghiep.createdBy = _author.userName;
    _dmHTDoanhnghiep.modifiredBy = _author.userName;
    Object.assign(_dmHTDoanhnghiep, model);
    let _entity: TblDmLoaiHinhDoanhNghiep = await this.uow
      .TbDmLoaiHinhDoanhNghiepRepo()
      .getOne()
      .where((x) => x.idLhdn)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Loại hình doanh nghiệp',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _dmHTDoanhnghiep);

    try {
      await this.uow.TbDmLoaiHinhDoanhNghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDmLoaiHinhDoanhNghiep(id): Promise<any> {
    const _entity: TblDmLoaiHinhDoanhNghiep = await this.uow
      .TbDmLoaiHinhDoanhNghiepRepo()
      .getOne()
      .where((x) => x.idLhdn)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmLoaiHinhDoanhNghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Hinh thuc noi dang ky hoc nghe
  async getTblDmNoiDaotao(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TblDmNoiDaotaoRepo().createQueryBuilder('x');
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tencoso LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: convertDataId('', 'tencoso', _data),
        page: offset || 1,
        limit: limit,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addTblDmNoiDaotao(model: DmNganhHocDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item = new TblDmNoiDaotao();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    const tencs = model.nganhhocTen;
    delete model.nganhhocTen;
    Object.assign(_item, model);
    _item.tencoso = tencs;
    let _check = await this.uow.TblDmNoiDaotaoRepo().getById(model.id);
    if (_check) {
      const lastItem = await this.uow
        .TblDmNoiDaotaoRepo()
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
        .TblDmNoiDaotaoRepo()
        .createQueryBuilder('x');
      const query = queryBuilder.insert().into(TblDmNoiDaotao).values(_item);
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
  async editTblDmNoiDaotao(id, model: DmNganhHocDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmNoiDaotao = new TblDmNoiDaotao();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    const tencs = model.nganhhocTen;
    delete model.nganhhocTen;
    Object.assign(_item, model);
    _item.tencoso = tencs;
    let _entity: TblDmNoiDaotao = await this.uow
      .TblDmNoiDaotaoRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy nơi đăng ký học nghề',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, _item);

    try {
      await this.uow.TblDmNoiDaotaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteTblDmNoiDaotao(id): Promise<any> {
    const _entity: TblDmNoiDaotao = await this.uow
      .TblDmNoiDaotaoRepo()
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
      await this.uow.TblDmNoiDaotaoRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // DS Đơn vị
  async getAppDonvi(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query: any = this.uow
        .TbAppDonviRepo()
        .createQueryBuilder('x')
        .select([
          'x.sott',
          'x.idCapQl',
          'x.macaptren',
          'x.tencaptren',
          'x.madonvi',
          'x.tendonvi',
          'x.tenReport',
          'x.diachi',
          'x.dienthoai',
          'x.email',
          'x.masothue',
          'x.sotk',
          'x.nganhang',
          'x.chucdanhLd',
          'x.tenLd',
          'x.chucdanhKt',
          'x.tenKt',
          'x.chucdanhQt',
          'x.tenQt',
          'x.emailDefault',
          'x.passwordDefault',
          'x.smtpServer',
          'x.smtpPort',
          'x.enableSsl',
          'x.smtpUseDefaultCredentials',
          'x.emailUser',
          'x.emailPassword',
          'x.maTinh',
          'x.maHuyen',
          'x.maXa',
          'x.thonbuon',
          'x.logoUrl',
          'x.status',
          'x.zalo',
          'x.facebook',
          'x.lstchinhanh',
          'x.lstthuthap',
          'x.lstdanhgia',
          'x.website',
          'x.portalId',
          'x.idTinh',
          'x.idxa',
        ]);
      const totalQuery = await query.getCount();
      if (search !== undefined && search !== null && search !== '') {
        const formattedSearch = search?.trim().replace(/\s+/g, ' ');
        query = query.where(`x.tendonvi LIKE N'%${formattedSearch}%'`);
      }
      query = query.skip(offset).take(limit || 100);
      let _data = await query.getMany();
      const count = await query.getCount();
      // _data = _data.map((item) => {
      //   if (item.logos && Buffer.isBuffer(item.logos)) {
      //     item.logos = item.logos.toString('base64');
      //   }
      // });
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

  async addAppDonvi(
    model: CreateAppDonviDto,
    file: Express.Multer.File,
  ): Promise<any> {
    const _donVi: TblAppDonvi = new TblAppDonvi();
    Object.assign(_donVi, model);
    if (!model.sott) {
      let getLength = await this.uow
        .TbAppDonviRepo()
        .getAll()
        .orderBy((x) => x.sott);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.sott),
        0,
      );
      _donVi.sott = largestValue + 1;
    } else {
      _donVi.sott = model.sott;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _donVi.status = model.status;
    let _checkBachoc = await this.uow
      .TbAppDonviRepo()
      .getOne()
      .where((x) => x.madonvi)
      .equal(model.madonvi);
    if (_checkBachoc) {
      throw new HttpException(
        {
          message: 'Đơn vị đã tồn tại',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    if (file) {
      _donVi.logos = file.buffer;
      _donVi.logoUrl = `/public/${file.filename}`;
    }
    const avatarBuffer = model.logos;
    if (avatarBuffer) {
      try {
        _donVi.logoUrl = await saveBufferToFile(avatarBuffer, 'logos.jpg');
      } catch (error) {
        throw new Error(`Failed to save avatar file: ${error.message}`);
      }
    }
    try {
      const res = await this.uow.TbAppDonviRepo().create(_donVi);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editAppDonvi(
    id,
    model: EditAppDonviDto,
    file: Express.Multer.File,
  ): Promise<any> {
    const _dmCapnghe: TblAppDonvi = new TblAppDonvi();
    Object.assign(_dmCapnghe, model);
    let _entity: TblAppDonvi = await this.uow
      .TbAppDonviRepo()
      .getOne()
      .where((x) => x.madonvi)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Đơn vị',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, _dmCapnghe);
    // Handle file upload and deletion of old avatar
    if (file) {
      // Check if there is an existing avatar URL
      if (_entity.logoUrl) {
        const oldAvatarPath = path.join(process.cwd(), _entity.logoUrl);
        try {
          await fs.promises.unlink(oldAvatarPath);
          console.log(`Deleted old avatar: ${oldAvatarPath}`);
        } catch (error) {
          console.error(`Failed to delete old avatar: ${error.message}`);
        }
      }
      _entity.logos = file.buffer;
      _entity.logoUrl = `/public/${file.filename}`;
    } else {
      _entity.logos = model.logos;
      _entity.logoUrl = null;
    }
    try {
      await this.uow.TbAppDonviRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteAppDonvi(id): Promise<any> {
    const _entity: TblAppDonvi = await this.uow
      .TbAppDonviRepo()
      .getOne()
      .where((x) => x.madonvi)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    // Check if there is an existing avatar URL and delete the corresponding file
    if (_entity.logoUrl) {
      const imgPath = path.join(process.cwd(), _entity.logoUrl);
      try {
        await fs.promises.unlink(imgPath);
        console.log(`Deleted avatar: ${imgPath}`);
      } catch (error) {
        console.error(`Failed to delete entity: ${error.message}`);
        // Retry mechanism or fallback to another API can be implemented here
        // For example, you can retry the deletion or use another method to handle the deletion
        // return {
        //   status: HttpStatus.INTERNAL_SERVER_ERROR,
        //   message: 'Xoá thất bại. Vui lòng thử lại sau!',
        // };
      }
    }
    try {
      await this.uow.TbAppDonviRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      console.error(`Error occurred: ${error.message}`);
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Đã xảy ra lỗi. Vui lòng thử lại sau!',
      };
    }
  }
  async getKhuCongNghiep(model: KCNDto): Promise<any> {
    const { limit, page, search, matinh } = model;
    let offset = (page - 1) * limit || 0;
    let query = this.uow.KhuCongNghiepRepo().createQueryBuilder('x');
    const totalQuery = await query.getCount();
    if (search !== undefined && search !== null && search !== '') {
      const formattedSearch = search?.trim().replace(/\s+/g, ' ');
      query = query.where(`x.kcnTen LIKE N'%${formattedSearch}%'`);
    }
    if (matinh === '%') {
      delete model.matinh;
    }
    if (matinh && matinh !== '0' && matinh !== '%') {
      query = query.where(`x.matinh LIKE :matinh`, { matinh: `%${matinh}%` });
    }

    query = query.skip(offset).take(limit || 100);
    let _data = await query.orderBy('x.createdDate', 'DESC').getMany();
    const count = await query.getCount();
    return {
      data: _data,
      page: offset || 1,
      limit: limit,
      total: count,
      totalQuery,
    };
  }
  async addKCN(model: KhuCongnghiepDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmKhuCongNghiep = new TblDmKhuCongNghiep();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .KhuCongNghiepRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, chucDanh) => Math.max(max, chucDanh.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    Object.assign(_item, model);
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    let _check = await this.uow
      .KhuCongNghiepRepo()
      .getOne()
      .where((x) => x.kcnId)
      .equal(_item.kcnId);
    if (_check) {
      const lastItem = await this.uow
        .KhuCongNghiepRepo()
        .createQueryBuilder('item')
        .orderBy('item.kcnId', 'DESC')
        .getOne();
      if (lastItem) {
        _item.kcnId = lastItem.kcnId + 1;
      } else {
        _item.kcnId = 1;
      }
    }
    try {
      const res = await this.uow.KhuCongNghiepRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm KCN thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editKCN(id: number, model: KhuCongnghiepDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    let _entity: TblDmKhuCongNghiep = await this.uow
      .KhuCongNghiepRepo()
      .getOne()
      .where((x) => x.kcnId)
      .equal(id);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);

    try {
      await this.uow.KhuCongNghiepRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật KCN thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteKCN(id: number): Promise<any> {
    const _entity = await this.uow
      .KhuCongNghiepRepo()
      .getOne()
      .where((x) => x.kcnId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.KhuCongNghiepRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // tt viec lam
  async getTinhtrangvieclam(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    let query = this.uow.TbDmTinhTrangViecLamRepo().createQueryBuilder('x');
    const totalQuery = await query.getCount();
    if (search !== undefined && search !== null && search !== '') {
      const formattedSearch = search?.trim().replace(/\s+/g, ' ');
      query = query.where(`x.tenTrangThai LIKE N'%${formattedSearch}%'`);
    }
    query = query.skip(offset).take(limit || 100);
    let _data = await query.orderBy('x.createdDate', 'DESC').getMany();
    const count = await query.getCount();
    return {
      data: _data,
      page: offset || 1,
      limit: limit,
      total: count,
      totalQuery,
    };
  }
  async addTinhtrangvieclam(model: TinhtrangVieclamDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmTinhTrangViecLam = new TblDmTinhTrangViecLam();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbDmTinhTrangViecLamRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, x) => Math.max(max, x.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    Object.assign(_item, model);
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    let _check = await this.uow
      .TbDmTinhTrangViecLamRepo()
      .getOne()
      .where((x) => x.maTrangThai)
      .equal(_item.maTrangThai);
    if (_check) {
      const lastItem = await this.uow
        .TbDmTinhTrangViecLamRepo()
        .createQueryBuilder('item')
        .orderBy('item.maTrangThai', 'DESC')
        .getOne();
      if (lastItem) {
        _item.maTrangThai = lastItem.maTrangThai + 1;
      } else {
        _item.maTrangThai = 1;
      }
    }
    try {
      const res = await this.uow.TbDmTinhTrangViecLamRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm KCN thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTinhtrangvieclam(
    id: number,
    model: TinhtrangVieclamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    let _entity: TblDmTinhTrangViecLam = await this.uow
      .TbDmTinhTrangViecLamRepo()
      .getOne()
      .where((x) => x.maTrangThai)
      .equal(id);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);
    try {
      await this.uow.TbDmTinhTrangViecLamRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật KCN thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTinhtrangvieclam(id: number): Promise<any> {
    const _entity = await this.uow
      .TbDmTinhTrangViecLamRepo()
      .getOne()
      .where((x) => x.maTrangThai)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmTinhTrangViecLamRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // phan loai viec lam
  async getPhanloaivieclam(model: SearchDanhmucDto): Promise<any> {
    const { limit, page, search } = model;
    let offset = (page - 1) * limit || 0;
    let query = this.uow.TbLoaiVieclamRepo().createQueryBuilder('x');
    const totalQuery = await query.getCount();
    if (search !== undefined && search !== null && search !== '') {
      const formattedSearch = search?.trim().replace(/\s+/g, ' ');
      query = query.where(`x.loaivieclamTen LIKE N'%${formattedSearch}%'`);
    }
    query = query.skip(offset).take(limit || 100);
    let _data = await query.orderBy('x.createdDate', 'DESC').getMany();
    const count = await query.getCount();
    return {
      data: _data,
      page: offset || 1,
      limit: limit,
      total: count,
      totalQuery,
    };
  }
  async addPhanloaigvieclam(model: PhanloaiVieclamDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _item: TblDmLoaiViecLam = new TblDmLoaiViecLam();
    _item.createdBy = _author.userName;
    _item.modifiredBy = _author.userName;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TbLoaiVieclamRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, x) => Math.max(max, x.displayOrder),
        0,
      );
      _item.displayOrder = largestValue + 1;
    } else {
      _item.displayOrder = model.displayOrder;
    }
    Object.assign(_item, model);
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    let _check = await this.uow
      .TbLoaiVieclamRepo()
      .getOne()
      .where((x) => x.loaivieclamId)
      .equal(_item.loaivieclamId);
    if (_check) {
      const lastItem = await this.uow
        .TbLoaiVieclamRepo()
        .createQueryBuilder('item')
        .orderBy('item.loaivieclamId', 'DESC')
        .getOne();
      if (lastItem) {
        _item.loaivieclamId = lastItem.loaivieclamId + 1;
      } else {
        _item.loaivieclamId = 1;
      }
    }
    try {
      const res = await this.uow.TbLoaiVieclamRepo().create(_item);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm KCN thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editPhanloaigvieclam(
    id: number,
    model: PhanloaiVieclamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    let _entity: TblDmLoaiViecLam = await this.uow
      .TbLoaiVieclamRepo()
      .getOne()
      .where((x) => x.loaivieclamId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, model);
    try {
      await this.uow.TbLoaiVieclamRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deletePhanloaigvieclam(id: number): Promise<any> {
    const _entity = await this.uow
      .TbLoaiVieclamRepo()
      .getOne()
      .where((x) => x.loaivieclamId)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbLoaiVieclamRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
