import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  AddDmHogiadinhDto,
  AddTvHoGdDto,
  BaocaoHDDto,
  BienDongDto,
  BienDongListDto,
  BiendongButtonDto,
  BiendongChitietDto,
  DKNLDM01PLIDto,
  DKNLDM01PLIKNsDto,
  DKTTM02PLIDto,
  DKTVLM01aPLIDto,
  DSNLDDto,
  DateFilterDto,
  DatesFilterDto,
  EditDmHogiadinhDto,
  EditTvHoGdDto,
  GetHoGdDto,
  GetNTDDto,
  GetTvHoGdDto,
  LdnnDto,
  M01aPliDto,
  M28BiendongDto,
  Mau01TT11Dto,
  Mau01cungTT01Dto,
  Mau02KnDto,
  Mau02TT01Dto,
  Mau02TT11Dto,
  Mau02Tt11Dto,
  NCLDM011TT11Dto,
  SoCungM01TT11Dto,
  TainanLdDto,
  TbLdnnMau03Dto,
  TheodoiTainanLDDto,
  // UpdateFamilyInfoDto,
  addBaocaoHDDto,
  addBiendongChitietDto,
  addMau03ApliDto,
  addMau03PliDto,
  addNCLDM02TT01Dto,
  addNTDDto,
  addTheodoiVLDto,
  editBiendongButtonDto,
  editDKNLDM01PLIKNsDto,
  // editDKTTM02PLIDto,
  editKqthnvDto,
  editMau03ApliDto,
  editMau03PliDto,
  editNTDDto,
  getKnsM01PliDto,
} from 'src/common/dto/thuthapTT.dto';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { TblDmHogiadinh } from 'src/entity/sql/TblDmHogiadinh.entity';
import { TblMau03Tt11 } from 'src/entity/sql/TblMau03Tt11.entity';
import { TblMau02Tt11 } from 'src/entity/sql/TblMau02Tt11.entity';
import { CommonService } from './common.service';
import * as fs from 'fs';
import * as path from 'path';
import { TblDmThanhvienGd } from 'src/entity/sql/TblDmThanhvienGd.entity';
import { isValidYear, mergeData, parseDateOrDefault } from 'src/common/utils';
import { TblMau03Apli } from 'src/entity/sql/TblMau03Apli.entity';
import { TblMau03Pli } from 'src/entity/sql/TblMau03Pli.entity';
import { CheckEmpty, convertToTblM28Biendong } from 'src/utils/common.utils';
import { TblDmHogiadinhInfo } from 'src/entity/sql/TblDmHogiadinhInfo.entity';
import { TtldMau03Ldnn } from 'src/entity/sql/TtldMau03Ldnn.entity';
import { TblM28Biendong } from 'src/entity/sql/TblM28Biendong.entity';
import * as moment from 'moment';
import { TblM01Plind23 } from 'src/entity/sql/TblM01Plind23.entity';
import { TblMau02Pli } from 'src/entity/sql/TblMau02Pli.entity';
import { TblM01aPli } from 'src/entity/sql/TblM01aPli.entity';
import { TtldMau01cung } from 'src/entity/sql/TtldMau01cung.entity';
import { TblM28TainanLd } from 'src/entity/sql/TblM28TainanLd.entity';
import { TblNhaTuyenDung } from 'src/entity/sql/TblNhaTuyenDung.entity';
import { TblMau02Kn } from 'src/entity/sql/TblMau02Kn.entity';
import { NghiepvuService } from './nghiepvu.service';
import { TblM28info } from 'src/entity/sql/TblM28info.entity';
import { TblM01Plikn } from 'src/entity/sql/TblM01Plikn.entity';
import { TblMau01Tt11 } from 'src/entity/sql/TblMau01Tt11.entity';
import { TtldMau02cau } from 'src/entity/sql/TtldMau02cau.entity';
import { TblM04Plin23 } from 'src/entity/sql/TblM04Plin23.entity';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { SearchBaseDto } from 'src/common/dto/common.dto';
import { SearchDanhmucDto } from 'src/common/dto/danhMuc.dto';
import { TblTuyenDung } from 'src/entity/sql/TblTuyenDung.entity';
import {
  getTuyendung,
  createGiaiquyetVieclamDto,
} from 'src/common/dto/nghiepvu.dto';
import { EncryptionService } from './encrypt.service';
import { TblM05Plin23 } from 'src/entity/sql/TblM05Plin23.entity';
@Injectable()
export class TTTTServices {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
    private readonly commonService: CommonService,
    private readonly nghiepvuService: NghiepvuService,
    private readonly encryptionService: EncryptionService,
  ) {}

  async getM28Biendong(model: BienDongDto): Promise<any> {
    const { yearTo, status, search } = model;
    try {
      let query = this.uow.TbM28BiendongRepo().createQueryBuilder('t');
      let totalQuery = await query.getCount();
      if (yearTo) {
        query.andWhere('YEAR(t.ngaylap) <= :yearTo', { yearTo });
      }
      if (status !== undefined && status !== null) {
        const statusValue = status === 1;
        query.andWhere('status = :statusValue', { statusValue });
      }
      const _data = await query.orderBy('t.createdDate', 'DESC').getMany();
      const uniqueIdDN = Array.from(
        new Set(_data.map((element) => element.idDn)),
      );
      const resDn =
        uniqueIdDN.length > 0 ? await this.getNTDByIds(uniqueIdDN) : [];
      const combinedData = _data.reduce((acc, element) => {
        const doanhnghiep = resDn.find(
          (item) => item.idDoanhNghiep === element.idDn,
        );
        const existing = acc.find((item) => item.idDn === element.idDn);

        if (existing) {
          existing.tenDoanhnghiep +
            `, Mã DN: ${doanhnghiep?.ntdMadn}, Mã số thuế: ${doanhnghiep?.mst}`;
        } else {
          acc.push({
            idDn: element.idDn,
            tenDoanhnghiep:
              doanhnghiep?.ntdTen +
              ' ' +
              'Mã DN: ' +
              doanhnghiep?.ntdMadn +
              ' ' +
              'Mã số thuế: ' +
              doanhnghiep?.mst,
          });
        }

        return acc;
      }, []);
      const finalData = search
        ? combinedData.filter((item) =>
            item.tenDoanhnghiep?.toLowerCase().includes(search.toLowerCase()),
          )
        : combinedData;
      return {
        data: finalData,
        total: finalData.length,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async getM28BiendongList(model: BienDongListDto): Promise<any> {
    const { id, page, limit } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbM28BiendongRepo().createQueryBuilder('t');
      let totalQuery = await query.getCount();
      query = query.where('idDn = :id', { id: id });
      query = query.skip(offset).take(limit || 100);
      const [resLoaiBH, resChucdanh, resTrinhdo, resLoaiHdld, resHdld, _data] =
        await Promise.all([
          this.uow.TbDmLoaiBhRepo().getAll(),
          this.uow.TbDmChucDanhRepo().getAll(),
          this.uow.TbDmBacHocDaotaoRepo().getAll(),
          this.uow.TbDmLoaihdldRepo().getAll(),
          this.uow.TinhTrangHopdongRepo().getAll(),
          query.orderBy('t.createdDate', 'DESC').getMany(),
        ]);
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.idUv)),
      );
      const resUv =
        uniqueIdUv.length > 0
          ? await this.nghiepvuService.getHosoUvByIds(uniqueIdUv)
          : [];
      const uniqueIdDN = Array.from(
        new Set(_data.map((element) => element.idDn)),
      );
      const resDn =
        uniqueIdDN.length > 0 ? await this.getNTDByIds(uniqueIdDN) : [];
      const mappedData = _data.map((element) => {
        const uv = resUv.find((item) => item.id === element.idUv);
        const dn = resLoaiBH.find((item) => item.id === element.idLoaiBh);
        const cd = resChucdanh.find(
          (item) => item.maChucDanh === element.idChucdanh,
        );
        const cmkt = resTrinhdo.find(
          (item) => item.idBacHoc === element.idBacHoc,
        );
        const loaihd = resLoaiHdld.find(
          (item) => item.id === element.idLoaiDhld,
        );
        const ttHd = resHdld.find((item) => item.id === element.idTinhtrangHd);
        const doanhnghiep = resDn.find(
          (item) => item.idDoanhNghiep === element.idDn,
        );

        return {
          ...element,
          hoTenUv: uv?.uvHoten ?? null,
          loaiHDLD: loaihd?.ten ?? null,
          ngaySinhUv: uv?.uvNgaysinh ?? null,
          uvGioitinh: uv?.uvGioitinh ?? null,
          danTocUv: uv?.idDanToc?.tenDt ?? null,
          dantocId: uv?.idDanToc?.idDt ?? null,
          soCmndUv: uv?.uvSoCmnd ?? null,
          trinhdoCm: cmkt?.description ?? null,
          loaiBH: dn?.ten ?? null,
          tenChucdanh: cd?.tenChucDanh ?? null,
          tinhtrangHd: ttHd?.ten ?? null,
          tenDoanhnghiep: doanhnghiep?.ntdTen ?? null,
        };
      });
      const count = await query.getCount();
      return {
        data: mappedData,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async getChiTietBiendong(model: BiendongChitietDto): Promise<any> {
    const { idphieu } = model;
    try {
      let query = this.uow
        .TbM28BiendongChitietRepo()
        .createQueryBuilder('t')
        .where('t.idphieu = :ID', { ID: idphieu });
      let totalQuery = await query.getCount();

      const [resNganh, resBachoc, resChucDanh, resLoaihd, _data] =
        await Promise.all([
          this.uow.TbDmNganhRepo().getAll(),
          this.uow.TbDmBacHocDaotaoRepo().getAll(),
          this.uow.TbDmChucDanhRepo().getAll(),
          this.uow.TbDmLoaihdldRepo().getAll(),
          query.orderBy('t.createdDate', 'DESC').getMany(),
        ]);
      const mappedData = _data.map((element) => {
        const nganhCu = resNganh?.find(
          (item) => item.nganhId === element.idNganhCu,
        );
        const nganhMoi = resNganh?.find(
          (item) => item.nganhId === element.idNganhMoi,
        );
        const bachocCu = resBachoc.find(
          (item) => item.idBacHoc === element.idBacHocCu,
        );
        const bachocMoi = resBachoc.find(
          (item) => item.idBacHoc === element.idBacHocMoi,
        );
        const chucDanhcu = resChucDanh.find(
          (item) => item.maChucDanh === element.idChucdanhCu,
        );
        const chucDanhMoi = resChucDanh.find(
          (item) => item.maChucDanh === element.idChucdanhMoi,
        );
        const loaiHdCu = resLoaihd.find(
          (item) => item.id === element.idLoaiDhldCu,
        );
        const loaiHdMoi = resLoaihd.find(
          (item) => item.id === element.idLoaiDhldMoi,
        );
        return {
          ...element,
          tenNganhCu: nganhCu ? nganhCu.nganhTen : null,
          tenNganhMoi: nganhMoi ? nganhMoi.nganhTen : null,
          tenBachocCu: bachocCu ? bachocCu.description : null,
          tenBachocMoi: bachocMoi ? bachocMoi.description : null,
          tenChucdanhCu: chucDanhcu ? chucDanhcu.tenChucDanh : null,
          tenChucdanhMoi: chucDanhMoi ? chucDanhMoi.tenChucDanh : null,
          tenLoaihdldCu: loaiHdCu ? loaiHdCu.ten : null,
          tenLoaihdldMoi: loaiHdMoi ? loaiHdMoi.ten : null,
        };
      });
      return {
        data: mappedData,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: [],
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async getButtonBiendong(model: BiendongButtonDto): Promise<any> {
    const { idphieu } = model;
    try {
      let query = this.uow
        .TbM28BiendongChitietRepo()
        .createQueryBuilder('t')
        .where('t.idphieu = :ID', { ID: idphieu })
        .orderBy({
          't.id': 'DESC',
          't.createdDate': 'DESC',
        })
        .leftJoinAndSelect('t.idphieu', 'pr');

      const [resNganh, resBachoc, resChucDanh, resLoaihd, _data] =
        await Promise.all([
          this.uow.TbDmNganhRepo().getAll(),
          this.uow.TbDmBacHocDaotaoRepo().getAll(),
          this.uow.TbDmChucDanhRepo().getAll(),
          this.uow.TbDmLoaihdldRepo().getAll(),
          query.getOne(),
        ]);
      const mappedData = _data
        ? [
            {
              ..._data,

              tenNganhCu:
                resNganh?.find((item) => item.nganhId === _data.idNganhCu)
                  ?.nganhTen || null,
              tenNganhMoi:
                resNganh?.find((item) => item.nganhId === _data.idNganhMoi)
                  ?.nganhTen || null,
              tenBachocCu:
                resBachoc.find((item) => item.idBacHoc === _data.idBacHocCu)
                  ?.description || null,
              tenBachocMoi:
                resBachoc.find((item) => item.idBacHoc === _data.idBacHocMoi)
                  ?.description || null,
              tenChucdanhCu:
                resChucDanh.find(
                  (item) => item.maChucDanh === _data.idChucdanhCu,
                )?.tenChucDanh || null,
              tenChucdanhMoi:
                resChucDanh.find(
                  (item) => item.maChucDanh === _data.idChucdanhMoi,
                )?.tenChucDanh || null,
              tenLoaihdldCu:
                resLoaihd.find((item) => item.id === _data.idLoaiDhldCu)?.ten ||
                null,
              tenLoaihdldMoi:
                resLoaihd.find((item) => item.id === _data.idLoaiDhldMoi)
                  ?.ten || null,
              ...(_data.idphieu || {}), // Merge `idphieu` at the top level
            },
          ]
        : [];
      return {
        data: mappedData,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: [],
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addChiTietBiendong(body: addBiendongChitietDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM28info = new TblM28info();
    _entity.createdBy = _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    delete _entity.id;
    let query = this.uow
      .TbM28BiendongRepo()
      .createQueryBuilder('t')
      .where('t.idphieu = :ID', { ID: body.idphieu });
    if (!query.getExists()) {
      return new HttpException('Không tìm thấy phiếu !', HttpStatus.NOT_FOUND);
    }
    if (!body.displayOrder) {
      let getLength = await query.getCount();
      _entity.displayOrder = getLength + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      // const res = await this.uow.TbM28BiendongChitietRepo().create(_entity);
      const res = await this.uow
        .TbM28BiendongChitietRepo()
        .createQueryBuilder('x')
        .insert()
        .into(TblM28info)
        .values(_entity)
        .execute()
        .catch((err) => {
          throw new Error(err);
        });
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editChiTietBiendong(
    id: number | string,
    body: addBiendongChitietDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    if (typeof id !== 'number') {
      id = Number(id);
    }
    const _entity: TblM28info = await this.uow
      .TbM28BiendongChitietRepo()
      .getById(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    try {
      await this.uow.TbM28BiendongChitietRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editButtonBiendong(
    id: number | string,
    body: editBiendongButtonDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    if (typeof id !== 'number') {
      id = Number(id);
    }
    const _entity: TblM28info = await this.uow
      .TbM28BiendongChitietRepo()
      .getById(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }

    Object.assign(_entity, body);

    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    try {
      await this.uow.TbM28BiendongChitietRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteChiTietBiendong(id: string | number): Promise<any> {
    if (typeof id !== 'number') {
      id = Number(id);
    }
    const _entity: TblM28info = await this.uow
      .TbM28BiendongChitietRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbM28BiendongChitietRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addM28Biendong(body: M28BiendongDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM28Biendong = new TblM28Biendong();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngayHdld = parseDateOrDefault(body.ngayHdld);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngayHieuluc = parseDateOrDefault(body.ngayHieuluc);
    _entity.ngayBaohiem = parseDateOrDefault(body.ngayBaohiem);
    _entity.ngayBatdau = parseDateOrDefault(body.ngayBatdau);
    _entity.ngayThoiviec = parseDateOrDefault(body.ngayThoiviec);
    _entity.startDate = parseDateOrDefault(body.startDate);
    _entity.endDate = parseDateOrDefault(body.endDate);
    delete _entity.idphieu;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbM28BiendongRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;

    const input = convertToTblM28Biendong(_entity);
    try {
      const res = await this.uow.TbM28BiendongRepo().create(input);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editM28Biendong(
    id: string,
    body: M28BiendongDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM28Biendong = await this.uow
      .TbM28BiendongRepo()
      .createQueryBuilder('x')
      .where('x.idphieu = :id', { id })
      .getOne();
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author?.userName;
    _entity.modifiredDate = new Date();
    _entity.ngayHdld = parseDateOrDefault(body.ngayHdld);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngayHieuluc = parseDateOrDefault(body.ngayHieuluc);
    _entity.ngayBaohiem = parseDateOrDefault(body.ngayBaohiem);
    _entity.ngayBatdau = parseDateOrDefault(body.ngayBatdau);
    _entity.ngayThoiviec = parseDateOrDefault(body.ngayThoiviec);
    _entity.startDate = parseDateOrDefault(body.startDate);
    _entity.endDate = parseDateOrDefault(body.endDate);
    // delete _entity.idphieu;
    try {
      await this.uow.TbM28BiendongRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteM28Biendong(id: string): Promise<any> {
    const _entity: TblM28Biendong = await this.uow
      .TbM28BiendongRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbM28BiendongRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // 1.5
  async getM01Plind23(model: DateFilterDto): Promise<any> {
    const { yearTo, yearFrom, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblM01Plind23Repo()
        .createQueryBuilder('01a')
        .leftJoinAndSelect('01a.tblM01Plikns', 'kn');
      // let query = this.uow.TblM01Plind23Repo().getAll();
      let totalQuery = await query.getCount();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query.andWhere('01a.ngaylap >= :yearFrom', {
          yearFrom: startOfYearFrom,
        });
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.andWhere('01a.ngaylap <= :yearTo', {
          yearTo: endOfYearTo,
        });
      }
      // const _data = await query.include(x=>x.tblM01Plikns)
      query = query.skip(offset).take(limit || 500);
      const _data = await query.orderBy('01a.ngaylap', 'DESC').getMany();
      const count = await query.getCount();
      return {
        data: _data,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addM01Plind23(body: DKNLDM01PLIDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM01Plind23 = new TblM01Plind23();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    delete _entity.idphieu;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblM01Plind23Repo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TblM01Plind23Repo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editM01Plind23(id: string, body: DKNLDM01PLIDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM01Plind23 = await this.uow
      .TblM01Plind23Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    try {
      await this.uow.TblM01Plind23Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteM01Plind23(id: string): Promise<any> {
    const _entity: TblM01Plind23 = await this.uow
      .TblM01Plind23Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM01Plind23Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // 1.5.1 Kinh nghiem lam viec M01pli
  async getM01PliKnsnd23(model: getKnsM01PliDto): Promise<any> {
    const { idphieu } = model;
    try {
      const check = this.uow
        .TblM01Plind23Repo()
        .getAll()
        .where((x) => x.idphieu)
        .equal(idphieu);
      if ((await check.count()) === 0) {
        throw new HttpException(
          {
            message: 'Phiếu không tồn tại trên hệ thống !',
            status: HttpStatus.NOT_FOUND,
            error: true,
            success: false,
          },
          HttpStatus.NOT_FOUND,
        );
      }
      const query = await this.uow
        .TblM01PliknRepo()
        .getAll()
        .where((x) => x.idphieu2)
        .equal(idphieu)
        .catch((err) => {
          throw new Error(err);
        });

      return {
        data: query,
        total: query.length,
        totalQuery: query.length,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: `Error: ${error}`,
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addM01PliKnsnd23(body: DKNLDM01PLIKNsDto): Promise<any> {
    const _entity: TblM01Plikn = new TblM01Plikn();
    Object.assign(_entity, body);
    const query = this.uow
      .TblM01Plind23Repo()
      .createQueryBuilder('t')
      .where('t.idphieu = :ID', { ID: body.idphieu });
    if ((await query.getCount()) === 0) {
      throw new HttpException(
        'Phiếu không tồn tại trên hệ thống !',
        HttpStatus.NOT_FOUND,
      );
    }
    if (!body.status) {
      body.status = true;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    const queryId = this.uow.TblM01PliknRepo().createQueryBuilder('t');
    let getLength = await queryId.getCount();
    _entity.id = getLength + 1;
    try {
      const res = await this.uow
        .TblM01PliknRepo()
        .createQueryBuilder('x')
        .insert()
        .into(TblM01Plikn)
        .values(_entity)
        .execute()
        .catch((err) => {
          throw new Error(err);
        });
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editM01PliKnsnd23(
    id: number | string,
    body: editDKNLDM01PLIKNsDto,
  ): Promise<any> {
    if (typeof id !== 'number') {
      id = Number(id);
    }
    const _entity: TblM01Plikn = await this.uow.TblM01PliknRepo().getById(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    try {
      await this.uow.TblM01PliknRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteM01PliKnsnd23(id: number | string): Promise<any> {
    const _entity: TblM01Plikn = await this.uow.TblM01PliknRepo().getById(id);
    if (typeof id !== 'number') {
      id = Number(id);
    }
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM01PliknRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 1.6
  async getMau02Pli(model: DateFilterDto): Promise<any> {
    const { yearTo, yearFrom, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblMau02PliRepo()
        .getAll()
        .orderBy((x) => x.createdDate);
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      query = query.skip(offset).take(limit || 100);
      const _data = await query;
      const count = await query.count();
      return {
        data: _data,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addMau02Pli(body: DKTTM02PLIDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau02Pli = new TblMau02Pli();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    const model: any = body;
    delete model.createdDate;
    delete model.modifiredDate;
    Object.assign(_entity, model);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    delete _entity.idphieu;
    if (!model.displayOrder) {
      let getLength = await this.uow
        .TblMau02PliRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = model.displayOrder;
    }
    if (typeof model.status === 'string') {
      model.status = model.status === 'true';
    }
    _entity.status = model.status;
    try {
      const res = await this.uow.TblMau02PliRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editMau02Pli(id: string, body: DKTTM02PLIDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau02Pli = await this.uow
      .TblMau02PliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    try {
      await this.uow.TblMau02PliRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau02Pli(id: string): Promise<any> {
    const _entity: TblMau02Pli = await this.uow
      .TblMau02PliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblMau02PliRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 1.7
  async getTblM01aPli(model: M01aPliDto): Promise<any> {
    const { yearTo, yearFrom, limit, page, idphieu } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblM01aPliRepo()
        .getAll()
        .orderBy((x) => x.createdDate);
      let totalQuery = await query.count();
      if (idphieu) {
        query = query.where((x) => x.idphieu).equal(idphieu);
      }
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }

      query = query
        .skip(offset)
        .take(limit || 100)
        .orderBy((x) => x.createdDate);
      const count = await query.count();
      const [
        resLHDN,
        resNganh,
        resChucdanh,
        resKinhnghiem,
        resLoaiHd,
        resCalam,
        resHTLV,
        resMucdich,
        resMucluong,
        resHinhthucTD,
        _data,
      ] = await Promise.all([
        this.commonService.getLoaihinhDn(),
        this.uow.TbDmNganhRepo().getAll(),
        this.uow.TbDmChucDanhRepo().getAll(),
        this.uow.TbDmkinhnghiemRepo().getAll(),
        this.uow.TbDmLoaihdldRepo().getAll(),
        this.uow.TbDmCaLamViecRepo().getAll(),
        this.uow.TbDmHinhthucLamviecRepo().getAll(),
        this.uow.TbDmMucdichLamviecRepo().getAll(),
        this.uow.TbDmMucLuongRepo().getAll(),
        this.uow.TbDmHinhthuctuyendungRepo().getAll(),
        query,
      ]);
      const uniqueIdphieu = Array.from(
        new Set(_data.map((element) => element.idphieu)),
      );
      const resUv =
        uniqueIdphieu.length > 0
          ? await this.nghiepvuService.getHosoUvByMaphieu(uniqueIdphieu)
          : [];
      const mappedData = _data.map((element) => {
        const ungvien: TblM01Plind23 = resUv.find(
          (item) => item.idphieu === element.idphieu,
        );
        const lhdn = resLHDN.data.find(
          (item) => item.idLhdn === element.idLhdn,
        );
        const nganh = resNganh.find((item) => item.nganhId === element.nganhId);
        const chucdanh = resChucdanh.find(
          (item) => item.maChucDanh === element.idChucvu,
        );
        const kinhnghiem = resKinhnghiem.find(
          (item) => item.id === element.idKinhnghiem,
        );
        const lhd = resLoaiHd.find((item) => item.id === element.idLoaiDhld);
        const calam = resCalam.find((item) => item.ma === element.idCalamviec);
        const hinhThuclv = resHTLV.find(
          (item) => item.id === element.idHinhthuc,
        );
        const mucdich = resMucdich.find(
          (item) => item.id === element.idMucdich,
        );
        const ml = resMucluong.find(
          (item) => item.idMucLuong === element.idMucluong,
        );
        const httd = resHinhthucTD.find(
          (item) => item.id === element.idHinhthucTd,
        );
        return {
          ...element,
          hoTen: ungvien ? ungvien.hoten : null,
          ngaysinh: ungvien ? ungvien.ngaysinh : null,
          idGioiTinh: ungvien ? ungvien.idGioitinh : null,
          diaChi: ungvien ? ungvien.diachiTt : null,
          trinhDoVanHoa: ungvien ? ungvien.idhocvan : null,
          nganhNghe: nganh ? nganh.nganhTen : null,
          bacDaoTao: ungvien ? ungvien.idBacHoc : null,
          tenLhdn: lhdn ? lhdn.tenLoaiHinh : null,
          tenChucvu: chucdanh ? chucdanh.tenChucDanh : null,
          tenKinhnghiem: kinhnghiem ? kinhnghiem.ten : null,
          tenLoaiDhld: lhd ? lhd.ten : null,
          tenCalamviec: calam ? calam.ten : null,
          tenHinhthuc: hinhThuclv ? hinhThuclv.ten : null,
          tenMucdich: mucdich ? mucdich.ten : null,
          tenMucluong: ml ? ml.tenMucLuong : null,
          tenHinhthucTd: httd ? httd.ten : null,
        };
      });
      return {
        data: mappedData,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addTblM01aPli(body: DKTVLM01aPLIDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM01aPli = new TblM01aPli();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblM01aPliRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
      if (typeof _entity.ngaylap == 'string') {
        _entity.ngaylap = new Date(_entity.ngaylap);
      }
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TblM01aPliRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTblM01aPli(
    id: string,
    body: DKTVLM01aPLIDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM01aPli = await this.uow
      .TblM01aPliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (body.level1 == 0) {
      body.level2 = null;
      body.level3 = null;
      body.level4 = null;
    }
    if (!_entity) {
      let newEntity = new TblM01aPli();
      Object.assign(newEntity, body);
      newEntity.modifiredBy = _author.userName;
      newEntity.modifiredDate = new Date();
      newEntity.ngaylap = parseDateOrDefault(body.ngaylap);
      try {
        const res = await this.uow.TblM01aPliRepo().create(newEntity);
        return {
          data: res,
          status: HttpStatus.OK,
          message: 'Thêm mới phiếu thành công !',
        };
      } catch (error) {
        throw new HttpException(
          error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    try {
      await this.uow.TblM01aPliRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTblM01aPli(id: string): Promise<any> {
    const _entity: TblM01aPli = await this.uow
      .TblM01aPliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM01aPliRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 1.8
  async getTtldMau01cung(model: SoCungM01TT11Dto): Promise<any> {
    const { yearTo, yearFrom, limit, page, maHuyen, maThon, maTinh, maXa } =
      model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TtldMau01cungRepo()
        .getAll()
        .orderBy((x) => x.createdDate);
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      if (maTinh) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.matinhHk).equal(maTinh),
        );
      }
      if (maHuyen) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.mahuyenHk).equal(maHuyen),
        );
      }
      if (maXa) {
        query = query.isolatedAnd((x) => x.and((x) => x.maxaHk).equal(maXa));
      }
      if (maThon) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.sonhaHk).contains(maThon),
        );
      }
      query = query.skip(offset).take(limit || 100);
      const [resHV, resDaotao, resChuyennganh, _data] = await Promise.all([
        this.uow.TbDmTDHocvanRepo().getAll(),
        this.uow.TbDmBacHocDaotaoRepo().getAll(),
        this.uow.TbDmchuyennganhRepo().getAll(),
        query,
      ]);
      const mappedData = _data.map((element) => {
        const hv = resHV.find((item) => item.hocvanId === element.idhocvan);
        const dt = resDaotao.find((item) => item.idBacHoc === element.idBacHoc);
        const cn = resChuyennganh.find(
          (item) => item.ma === element.idNganhnghe,
        );
        return {
          ...element,
          trinhDoVanHoa: hv ? hv.hocvanTen : null,
          trinhdoDaotao: dt ? dt.description : null,
          chuyenMonKt: cn ? cn.ten : null,
        };
      });
      const count = await query.count();
      return {
        data: mappedData,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addTtldMau01cung(body: Mau01cungTT01Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau01cung = new TtldMau01cung();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    delete _entity.idphieu;
    // delete _entity.ageMin;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TtldMau01cungRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    _entity.iddoituong = _entity.chkHongheo
      ? 3
      : _entity.chkTantat
      ? 4
      : _entity.chkHocanngheo
      ? 13
      : _entity.dantocts
      ? 2
      : 1;
    try {
      const res = await this.uow.TtldMau01cungRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTtldMau01cung(
    id: string,
    body: Mau01cungTT01Dto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau01cung = await this.uow
      .TtldMau01cungRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    try {
      await this.uow.TtldMau01cungRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTtldMau01cung(id: string): Promise<any> {
    const _entity: TtldMau01cung = await this.uow
      .TtldMau01cungRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TtldMau01cungRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 1.9
  async getTblM28TainanLd(model: TainanLdDto): Promise<any> {
    const { year } = model;
    try {
      let query = this.uow.TblM28TainanLdRepo().createQueryBuilder('x');
      let totalQuery = await query.getCount();
      if (year) {
        query = query.andWhere('YEAR(x.ngay) = :year', { year });
      }
      const [resultTTTainan, _data] = await Promise.all([
        this.commonService.getTainanTt(),
        query.orderBy('x.createdDate', 'DESC').getMany(),
      ]);

      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.iduv)),
      );

      const resUv =
        uniqueIdUv.length > 0
          ? await this.nghiepvuService.getHosoUvByIds(uniqueIdUv)
          : [];

      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDoanhnghiep)),
      );

      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];

      const mappedData = _data.map((element) => {
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDoanhnghiep,
        );
        const tainan = resultTTTainan.data.find(
          (item) => item.ma === element.idTainan,
        );
        const ungvien = resUv.find((item) => item.id === element.iduv);
        return {
          ...element,
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : null,
          tttainan: tainan ? tainan.ten : null,
          ungVien: ungvien ? ungvien.uvHoten : null,
        };
      });
      return {
        data: mappedData,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return new HttpException(
        error.messsage,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addTblM28TainanLd(body: TheodoiTainanLDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM28TainanLd = new TblM28TainanLd();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngay = parseDateOrDefault(body.ngay);
    delete _entity.id;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblM28TainanLdRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TblM28TainanLdRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTblM28TainanLd(
    id: number,
    body: TheodoiTainanLDDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM28TainanLd = await this.uow
      .TblM28TainanLdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngay = parseDateOrDefault(body.ngay);
    try {
      await this.uow.TblM28TainanLdRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTblM28TainanLd(id: number): Promise<any> {
    const _entity: TblM28TainanLd = await this.uow
      .TblM28TainanLdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM28TainanLdRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // ===========================================
  async getDSNLD(model: DateFilterDto): Promise<any> {
    const { yearTo, yearFrom, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbDSNLDRepo().getAll();
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      query = query.skip(offset).take(limit || 500);
      const _data = await query.orderBy((x) => x.createdDate);
      const count = await query.count();
      return {
        data: _data,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      return {
        data: null,
        total: 0,
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        error: true,
        success: false,
        message:
          'An error occurred while fetching data. Please try again later.',
      };
    }
  }

  async addDSNLD(body: DSNLDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Tt11 = new TblMau03Tt11();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.thoigianHd = parseDateOrDefault(body.thoigianHd);

    delete _entity.idphieu;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbDSNLDRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TbDSNLDRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDSNLD(id: string, body: DSNLDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Tt11 = await this.uow
      .TbDSNLDRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Người lao động không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.thoigianHd = parseDateOrDefault(body.thoigianHd);

    try {
      await this.uow.TbDSNLDRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDSNLD(id): Promise<any> {
    const _entity: TblMau03Tt11 = await this.uow
      .TbDSNLDRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Người lao động không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDSNLDRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDmHogiadinh(model: GetHoGdDto): Promise<any> {
    const { type, yearTo, yearFrom, maHuyen, thonbuon, maTinh, maXa } = model;
    try {
      let query = this.uow
        .TbDmHogiadinhRepo()
        .getAll()
        .orderBy((x) => x.createdDate);
      let totalQuery = await query.count();
      if (yearFrom && yearFrom !== 0) {
        query = query.where((x) => x.nam).greaterThanOrEqual(yearFrom);
      }
      if (yearTo && yearTo !== 0) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.nam).lessThanOrEqual(yearTo),
        );
      }
      if (thonbuon) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.maThon).equal(thonbuon),
        );
      } else if (maXa) {
        query = query.isolatedAnd((x) => x.and((x) => x.maXa).equal(maXa));
      } else if (maHuyen) {
        query = query.isolatedAnd((x) =>
          x.and((x) => x.maHuyen).equal(maHuyen),
        );
      } else if (maTinh) {
        query = query.isolatedAnd((x) => x.and((x) => x.matinh).equal(maTinh));
      }
      if (type === 1) {
        query = query
          .where((x) => x.soHk)
          .isNotNull()
          .and((x) => x.soHk)
          .notEqual('');
      }
      if (type === 2) {
        query = query
          .where((x) => x.soKt3)
          .isNotNull()
          .and((x) => x.soKt3)
          .notEqual('');
      }
      const [
        resultDanToc,
        resultTonGiao,
        resultKhuvuc,
        resultZone,
        phanLoai,
        bienDong,
        _data,
      ] = await Promise.all([
        this.uow.TbDmDanTocRepo().getAll(),
        this.uow.TbDmTongiaoRepo().getAll(),
        this.uow.TbDmKhuVucRepo().getAll(),
        this.uow.TbDmVungRepo().getAll(),
        this.uow.TbDmLoaihongheoRepo().getAll(),
        this.uow.TbDmBiendongRepo().getAll(),
        query,
      ]);
      const mappedData = _data.map((element) => {
        const danToc = resultDanToc.find(
          (item) => item.idDt === element.idDantoc,
        );
        const tonGiao = resultTonGiao.find(
          (item) => item.idTg === element.idTongiao,
        );
        const khuVuc = resultKhuvuc.find(
          (item) => item.idKhuVuc === element.idKhuvuc,
        );
        const zone = resultZone.find((item) => item.id === element.zoneId);
        const phanloai = phanLoai.find(
          (item) => item.id === element.idPhanloai,
        );
        const biendong = bienDong.find(
          (item) => item.id === element.idBiendong,
        );
        return {
          ...element,
          tenDantoc: danToc ? danToc.tenDt : null,
          tenTongiao: tonGiao ? tonGiao.tenTg : null,
          tenKhuvuc: khuVuc ? khuVuc.tenKhuVuc : null,
          zone: zone ? zone.ten : null,
          phanloaiTen: phanloai ? phanloai.ten : null,
          biendongTen: biendong ? biendong.ten : null,
        };
      });
      return {
        data: mappedData,
        total: await query.count(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addDmHogiadinh(
    body: AddDmHogiadinhDto,
    author,
    file: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmHogiadinh = new TblDmHogiadinh();
    const _check = await this.uow
      .TbDmHogiadinhRepo()
      .getOne()
      .where((x) => x.maho)
      .equal(body.maho)
      .catch((error) => {
        throw error;
      });
    if (_check) {
      throw new HttpException(
        {
          message: 'Mã hộ đã tồn tại trên hệ thống !',
          status: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngaycap = parseDateOrDefault(body.ngaycap);

    Object.assign(_entity, body);
    delete _entity.id;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbDmHogiadinhRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    if (file) {
      // _item.filePath = file.buffer;
      // _item.avatarUrl = file.path;
      _entity.filePath = `/public/${file.filename}`;
    }
    _entity.matinh = body.matinh?.toLowerCase();
    _entity.thonbuon = _entity.thonbuon ? _entity.thonbuon : '';
    _entity.diachi = _entity.diachi ? _entity.diachi : '';
    try {
      const res = await this.uow.TbDmHogiadinhRepo().create(_entity);
      // const createTThoGd = await this.uow
      //   .TbDmHogiadinhRepo()
      //   .getOne()
      //   .where((x) => x.maho)
      //   .equal(res.maho);
      return {
        data: res.maho,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDmHogiadinh(
    id: string,
    body: EditDmHogiadinhDto,
    author,
    file: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmHogiadinh = await this.uow
      .TbDmHogiadinhRepo()
      .getOne()
      .where((x) => x.maho)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Hộ không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.code = body.code;
    _entity.soHk = body.soHk;
    _entity.soKt3 = body.soKt3;
    _entity.nam = body.nam;
    _entity.soQuyen = body.soQuyen;
    _entity.iduv = body.iduv;
    _entity.tenchuho = body.tenchuho;
    _entity.matinh = body.matinh;
    _entity.maHuyen = body.maHuyen;
    _entity.maXa = body.maXa;
    _entity.maThon = body.maThon;
    _entity.thonbuon = body.thonbuon;
    _entity.diachi = body.diachi;
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngaycap = parseDateOrDefault(body.ngaycap);
    _entity.idGioitinh = body.idGioitinh;
    _entity.soCccd = body.soCccd;
    _entity.masothue = body.masothue;
    _entity.idDantoc = body.idDantoc;
    _entity.idTongiao = body.idTongiao;
    _entity.idKhuvuc = body.idKhuvuc;
    _entity.zoneId = body.zoneId;
    _entity.idPhanloai = body.idPhanloai;
    _entity.sothanhvien = body.sothanhvien;
    _entity.displayOrder = body.displayOrder;
    _entity.idBiendong = body.idBiendong;
    _entity.status = body.status;
    if (file) {
      if (_entity.filePath) {
        const oldFilePath = path.join(process.cwd(), _entity.filePath);
        try {
          await fs.promises.unlink(oldFilePath);
          console.log(`Deleted old file: ${oldFilePath}`);
        } catch (error) {
          console.error(`Failed to delete old file: ${error.message}`);
        }
      }
      _entity.filePath = `/public/${file.filename}`;
    } else {
      _entity.filePath = null;
    }
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    try {
      await this.uow.TbDmHogiadinhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(
        `Error:${error}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteDmHogiadinh(id): Promise<any> {
    const _entity: TblDmHogiadinh = await this.uow
      .TbDmHogiadinhRepo()
      .getOne()
      .where((x) => x.maho)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mã hộ không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    // Check if there is an existing avatar URL and delete the corresponding file
    if (_entity.filePath) {
      const filePath = path.join(process.cwd(), _entity.filePath);
      try {
        await fs.promises.unlink(filePath);
        console.log(`Deleted file: ${filePath}`);
      } catch (error) {
        console.error(`Failed to delete file: ${error.message}`);
      }
    }
    try {
      await this.uow.TbDmHogiadinhRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Danhsach bien dong
  async getBiendongGd(model: GetTvHoGdDto): Promise<any> {
    const { id } = model;
    if (!id) {
      return { data: [] };
    }
    const hoGd: TblDmHogiadinh = await this.uow
      .TbDmThanhvienGdRepo()
      .getOne()
      .where((x) => x.maho)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!hoGd) {
      throw new HttpException(
        `Error : Không tìm thấy hộ gia đình`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      // const biendongList = await this.uow
      //   .TbDmHogiadinhBdRepo()
      //   .getAll()
      //   .where((x) => x.id)
      //   .equal(hoGd.idBiendong);
      return {
        // data: biendongList,
        data: [],
        success: true,
        error: false,
        status: HttpStatus.OK,
      };
    } catch (error) {}
  }

  async getDmThanhvienGd(model: GetTvHoGdDto): Promise<any> {
    const { id } = model;
    let query;
    if (CheckEmpty(id)) {
      return { data: [] };
    } else {
      query = await this.uow
        .TbDmThanhvienGdRepo()
        .getAll()
        .where((x) => x.maho)
        .equal(id)
        .orderBy((x) => x.createdDate)
        .catch((error) => {
          throw error;
        });
    }
    const [
      resultDanToc,
      resultTonGiao,
      bienDong,
      quanHe,
      capHoc,
      GDPT,
      TdHocvan,
      bacHoc,
      chuyenMon,
      doiTuong,
      sttVieclam,
      loaiVieclam,
      lamCong,
      troCap,
      NKt,
      Vithevieclam,
      loaiHinhDn,
      Loaithatnghiep,
      TgThatnghiep,
      _data,
    ] = await Promise.all([
      this.commonService.getDantoc(),
      this.commonService.getTonGiao(),
      this.commonService.getbienDong(),
      this.commonService.getQuanhe(),
      this.commonService.getCaphoc(),
      this.commonService.getGDPT(),
      this.commonService.getTdHocvan(),
      this.commonService.getBachoc(),
      this.commonService.getChuyenMon(),
      this.commonService.getDoiTuong(),
      this.commonService.getStatusVieclam(),
      this.commonService.getLoaiVieclam(),
      this.commonService.getLamCong(),
      this.commonService.getTroCap(),
      this.commonService.getNKt(),
      this.commonService.getVithevieclam(),
      this.commonService.getLoaihinhDn(),
      this.commonService.getLoaiThatnghiep(),
      this.commonService.getTgThatnghiep(),
      query,
    ]);
    const mappedData = _data.map((element) => {
      const danToc = resultDanToc.data.find(
        (item) => item.idDt === element.idDantoc,
      );
      const tonGiao = resultTonGiao.data.find(
        (item) => item.idTg === element.idTongiao,
      );
      const biendong = bienDong.data.find(
        (item) => item.id === element.idBiendong,
      );
      const quanhe = quanHe.data.find((item) => item.id === element.idQuanhe);
      const caphoc = capHoc.data.find((item) => item.id === element.idCaphoc);
      const gdpt = GDPT.data.find((item) => item.hocvanId === element.idGdpt);
      const tdhv = TdHocvan.data.find(
        (item) => item.hocvanId === element.idTdHocvan,
      );
      const bachoc = bacHoc.data.find(
        (item) => item.idBacHoc === element.idBachoc,
      );
      const chuyemon = chuyenMon.data.find(
        (item) => item.maChuyenMon === element.idchuyenmon,
      );
      const doituong = doiTuong.data.find(
        (item) => item.dtcsId === element.idDoituong,
      );
      const statusVl = sttVieclam.data.find(
        (item) => item.id === element.idStatusVieclam,
      );
      const loaiVl = loaiVieclam.data.find(
        (item) => item.loaivieclamId === element.idLoaiVieclam,
      );
      const lamcong = lamCong.data.find(
        (item) => item.id === element.idLamconganluong,
      );
      const trocap = troCap.data.find(
        (item) => item.id === element.idHuongtrocap,
      );
      const nkt = NKt.data.find((item) => item.idNkt === element.idNkt);
      const Vithe = Vithevieclam.data.find(
        (item) => item.id === element.idVithevieclam,
      );
      const LoaiDn = loaiHinhDn.data.find(
        (item) => item.idLhdn === element.idLoaihinhDn,
      );
      const LoaiTn = Loaithatnghiep.data.find(
        (item) => item.id === element.idLoaithatnghiep,
      );
      const TgTn = TgThatnghiep.data.find(
        (item) => item.id === element.idTGthatnghiep,
      );
      return {
        ...element,
        tenDantoc: danToc ? danToc.tenDt : null,
        tenTongiao: tonGiao ? tonGiao.tenTg : null,
        biendongTen: biendong ? biendong.ten : null,
        quanHe: quanhe ? quanhe.ten : null,
        capHoc: caphoc ? caphoc.ten : null,
        gdpt: gdpt ? gdpt.hocvanTen : null,
        tdHocvan: tdhv ? tdhv.hocvanTen : null,
        bacHoc: bachoc ? bachoc.description : null,
        chuyenMon: chuyemon ? chuyemon.tenChuyenMon : null,
        doiTuong: doituong ? doituong.dtcsTen : null,
        statusViecLam: statusVl ? statusVl.ten : null,
        loaiViecLam: loaiVl ? loaiVl.loaivieclamTen : null,
        lamCongAnLuong: lamcong ? lamcong.ten : null,
        huongTroCap: trocap ? trocap.ten : null,
        NKt: nkt ? nkt.tenNganhKt : null,
        Vithevieclam: Vithe ? Vithe.ten : null,
        LoaihinhDn: LoaiDn ? LoaiDn.tenLoaiHinh : null,
        Loaithatnghiep: LoaiTn ? LoaiTn.ten : null,
        TGthatnghiep: TgTn ? TgTn.ten : null,
      };
    });
    return { data: mappedData };
  }

  async addThanhvienGd(body: AddTvHoGdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmThanhvienGd = new TblDmThanhvienGd();
    _entity.createdBy = _author.userName;
    Object.assign(_entity, body);
    delete _entity.id;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbDmThanhvienGdRepo()
        .getAll()
        .where((x) => x.maho)
        .equal(body.maho)
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    try {
      const res = await this.uow.TbDmThanhvienGdRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editThanhvienGd(id, body: EditTvHoGdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmThanhvienGd = await this.uow
      .TbDmThanhvienGdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((error) => {
        throw error;
      });

    if (!_entity) {
      throw new HttpException(
        {
          message: 'Thành viên không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }

    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();

    try {
      await this.uow.TbDmThanhvienGdRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteThanhvienGd(id): Promise<any> {
    const _entity: TblDmThanhvienGd = await this.uow
      .TbDmThanhvienGdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Thành viên không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbDmThanhvienGdRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // async getThongtinHoGd(model: GetTvHoGdDto): Promise<any> {
  //   const { id } = model;
  //   if (CheckEmpty(id)) {
  //     try {
  //       let _list = await this.uow
  //         .tmpGroupFamilyRepo()
  //         .getAll()
  //         .include((x) => x.tmpFamilies);
  //       return {
  //         data: _list,
  //       };
  //     } catch (error) {
  //       throw new HttpException(
  //         `Error: ${error}`,
  //         HttpStatus.INTERNAL_SERVER_ERROR,
  //       );
  //     }
  //   } else {
  //     try {
  //       let _list = await this.uow
  //         .TbDmHogiadinhRepo()
  //         .getAll()
  //         .where((x) => x.maho)
  //         .equal(id)
  //         .include((x) => x.tblDmHogiadinhInfos)
  //         .select((x) => x.tblDmHogiadinhInfos);
  //       const _data: any = _list;

  //       const tblDmHogiadinhInfos = _data
  //         .map((item) => item.tblDmHogiadinhInfos)
  //         .flat();

  //       return {
  //         data: tblDmHogiadinhInfos,
  //       };
  //     } catch (error) {
  //       throw new HttpException(
  //         `Error: ${error}`,
  //         HttpStatus.INTERNAL_SERVER_ERROR,
  //       );
  //     }
  //   }
  // }

  async getThongtinHoGd(model: GetTvHoGdDto): Promise<any> {
    const { id } = model;
    let dataWhenNoId = [];
    let dataWhenHaveId = [];
    dataWhenNoId = await this.uow
      .tmpGroupFamilyRepo()
      .getAll()
      .include((x) => x.tmpFamilies);
    if (!CheckEmpty(id)) {
      try {
        const list = await this.uow
          .TbDmHogiadinhRepo()
          .getAll()
          .where((x) => x.maho)
          .equal(id)
          .include((x) => x.tblDmHogiadinhInfos)
          .select((x) => x.tblDmHogiadinhInfos);
        const _data: any = list;
        dataWhenHaveId = _data.map((item) => item.tblDmHogiadinhInfos).flat();
      } catch (error) {
        throw new HttpException(
          `Error: ${error}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
    // Combine the data
    const combinedData = mergeData(dataWhenNoId, dataWhenHaveId);
    return {
      data: combinedData,
    };
  }

  async updateThongTinHoGd(id, body): Promise<any> {
    const receiveData = body.thongtinchil;
    const entity = await this.uow
      .tblDmHogiadinhInfoRepo()
      .getOne()
      .where((x) => x.maho)
      .equal(id)
      .and((x) => x.id)
      .equal(receiveData.id);
    if (entity) {
      Object.assign(entity, receiveData);
      try {
        const res = await this.uow.tblDmHogiadinhInfoRepo().update(entity);
        return res;
      } catch (error) {
        throw new HttpException(
          `Error: ${error}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
    if (!entity) {
      let _entity: TblDmHogiadinhInfo = new TblDmHogiadinhInfo();
      Object.assign(_entity, receiveData);
      _entity.maho = id;
      try {
        const res = await this.uow.tblDmHogiadinhInfoRepo().upsert(_entity);
        return res;
      } catch (error) {
        throw new HttpException(
          `Error: ${error}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }

  async getMau02Tt11(model: Mau02TT11Dto): Promise<any> {
    const { yearTo, yearFrom, id, iduv, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbMau02Tt11Repo()
        .getAll()
        .orderBy((x) => x.createdDate);
      
      // Apply iduv filter if provided
      if (iduv) {
        query = query.where((x) => x.iduv).equal(iduv);
      }
      
      // Apply date filters
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        if (iduv) {
          query = query.isolatedAnd((x) =>
            x.and((x) => x.ngaylap).greaterThanOrEqual(startOfYearFrom),
          );
        } else {
          query = query
            .where((x) => x.ngaylap)
            .greaterThanOrEqual(startOfYearFrom);
        }
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      
      // Get total count AFTER filters but BEFORE pagination
      const totalQuery = await query.count();
      
      // Handle special case for getting work experience by idphieu
      if (id) {
        try {
          let knsQuery = this.uow
            .TblMau02KnRepo()
            .getAll()
            .where((x) => x.idphieu2)
            .equal(id);
          return {
            data: await knsQuery,
            total: await knsQuery.count(),
            status: HttpStatus.OK,
            error: false,
            success: true,
          };
        } catch (error) {
          throw new HttpException(
            error.message,
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
        }
      }
      
      // Apply pagination
      query = query.skip(offset).take(limit || 50);
      const _data = await query;

      // const uniqueIdUv = Array.from(
      //   new Set(_data.map((element) => element.iduv)),
      // );
      // const resUv =
      //   uniqueIdUv.length > 0
      //     ? await this.nghiepvuService.getHosoUvByIds(uniqueIdUv)
      //     : [];

      // const mappedData = _data.map((element) => {
      //   const uv: TblHoSoUngVien = resUv.find(
      //     (item) => item.id === element.iduv,
      //   );

      //   return {
      //     ...element,
      //     uvHoten: uv ? uv.uvHoten : null,
      //     uvCCCD: uv ? uv.uvSoCmnd : null,
      //     uvGioitinh: uv ? uv.uvGioitinh : null,
      //   };
      // });
      return {
        data: _data,
        total: totalQuery, // Total records after filters
        totalQuery, // Same as total for consistency
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addMau02Tt11(body: Mau02Tt11Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author?.user_id);
    const _entity: TblMau02Tt11 = new TblMau02Tt11();
    
    // Set required fields BEFORE Object.assign
    const creatorName = _author?.userName || 'system';
    _entity.createdBy = creatorName;
    _entity.modifiredBy = creatorName;
    _entity.tenNguoiViet = creatorName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    
    // Now assign body data (this might overwrite tenNguoiViet if provided)
    Object.assign(_entity, body);
    
    // If tenNguoiViet was provided in body and is not empty, use it for createdBy
    if (body.tenNguoiViet && body.tenNguoiViet.trim() !== '') {
      _entity.createdBy = body.tenNguoiViet;
      _entity.modifiredBy = body.tenNguoiViet;
      _entity.tenNguoiViet = body.tenNguoiViet;
    }
    
    // Ensure createdBy is never null or empty
    if (!_entity.createdBy || _entity.createdBy.trim() === '') {
      _entity.createdBy = 'system';
      _entity.modifiredBy = 'system';
      _entity.tenNguoiViet = 'system';
    }
    
    console.log('🔍 Debug addMau02Tt11:', {
      authorUserId: author?.user_id,
      authorUserName: _author?.userName,
      bodyTenNguoiViet: body.tenNguoiViet,
      finalCreatedBy: _entity.createdBy,
    });
    
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    delete _entity.idphieu;
    
    // Generate Idphieu (auto-increment)
    const allRecords = await this.uow.TbMau02Tt11Repo().getAll();
    const maxIdphieu = allRecords.reduce((max, record) => {
      const idphieu = parseInt(record.idphieu) || 0;
      return Math.max(max, idphieu);
    }, 0);
    const newIdphieu = maxIdphieu + 1;
    _entity.idphieu = newIdphieu.toString();
    
    // Generate Maphieu in format "Idphieu/yymmddhhmmss"
    const now = new Date();
    const yy = now.getFullYear().toString().slice(-2);
    const mm = (now.getMonth() + 1).toString().padStart(2, '0');
    const dd = now.getDate().toString().padStart(2, '0');
    const hh = now.getHours().toString().padStart(2, '0');
    const min = now.getMinutes().toString().padStart(2, '0');
    const ss = now.getSeconds().toString().padStart(2, '0');
    const timestamp = `${yy}${mm}${dd}${hh}${min}${ss}`;
    _entity.maphieu = `${newIdphieu}/${timestamp}`;
    
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbMau02Tt11Repo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    
    // Set default values for required fields
    if (!_entity.iduv) {
      _entity.iduv = '0';
    }
    if (!_entity.idStatusVieclam) {
      _entity.idStatusVieclam = 1;
    }
    if (!_entity.hoten) {
      _entity.hoten = '';
    }
    if (!_entity.idGioitinh) {
      _entity.idGioitinh = 1; // Default to male
    }
    if (!_entity.idhocvan) {
      _entity.idhocvan = 0;
    }
    // idChuyenmon is now for ChuyenNganhDaoTao (required field in DB, but logically nullable)
    if (!_entity.idChuyenmon) {
      _entity.idChuyenmon = 0; // Default value for required field
    }
    if (!_entity.tenVv) {
      _entity.tenVv = '';
    }
    if (!_entity.motaCv) {
      _entity.motaCv = '';
    }
    // idBacHoc is now for BacMonDaoTao (nullable varchar)
    try {
      const res = await this.uow.TbMau02Tt11Repo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addMau02Kn(body: Mau02KnDto): Promise<any> {
    const _entity: TblMau02Kn = new TblMau02Kn();
    const query = this.uow.TblMau02KnRepo().getAll();
    const length = await query.count();
    _entity.id = length + 1;
    let check = await this.uow.TblMau02KnRepo().getById(_entity.id);
    if (check) {
      _entity.id += 1;
    }
    Object.assign(_entity, body);
    if (typeof body.status === 'string') {
      _entity.status = body.status === 'true';
    } else {
      _entity.status = body.status;
    }
    try {
      const res = await this.uow.TblMau02KnRepo().upsert(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau02Kn(id: number): Promise<any> {
    if (typeof id === 'string') {
      id = Number(id);
    }
    const _entity: TblMau02Kn = await this.uow.TblMau02KnRepo().getById(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblMau02KnRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editMau02Tt11(id: string, body: Mau02Tt11Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau02Tt11 = await this.uow
      .TbMau02Tt11Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    if (body.idphieu) {
      delete body.idphieu;
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    try {
      await this.uow.TbMau02Tt11Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau02Tt11(id): Promise<any> {
    const _entity: TblMau02Tt11 = await this.uow
      .TbMau02Tt11Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbMau02Tt11Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getMau03Apli(model: DateFilterDto): Promise<any> {
    const { yearTo, yearFrom, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbMau03ApliRepo().getAll();
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      query = query.skip(offset).take(limit || 100);
      const [_data, resNhomnganh, resChucvu, resTrinhdo] = await Promise.all([
        query.orderBy((x) => x.createdDate),
        this.uow.TbDmChuyenMonRepo().getAll(),
        this.uow.TbDmChucDanhRepo().getAll(),
        this.uow.TbDmBacHocDaotaoRepo().getAll(),
      ]);
      const uniqueIdphieu = Array.from(
        new Set(_data.map((element) => element.idphieu)),
      );
      const resDn =
        uniqueIdphieu.length > 0
          ? await this.nghiepvuService.getHosoDnByMaphieu(uniqueIdphieu)
          : [];
      const mappedData = _data.map((element) => {
        const doanhnghiep: TblMau03Pli = resDn.find(
          (item) => item.idphieu === element.idphieu,
        );
        const nn = resNhomnganh.find(
          (item) => item.maChuyenMon === element.idngheDt,
        );
        const cd = resChucvu.find(
          (item) => item.maChucDanh === element.idChucvu,
        );
        const cmkt = resTrinhdo.find(
          (item) => item.idBacHoc === element.idBacHoc,
        );
        return {
          ...element,
          tenDoanhnghiep: doanhnghiep ? doanhnghiep.tenDn : null,
          nguoiDaidien: doanhnghiep ? doanhnghiep.tenGd : null,
          diachiDn: doanhnghiep ? doanhnghiep.diachiDn : null,
          tenChucvu: cd ? cd.tenChucDanh : null,
          tenNganhnghe: nn ? nn.tenChuyenMon : null,
          tenTrinhdo: cmkt ? cmkt.description : null,
        };
      });
      const count = await query.count();
      return {
        data: mappedData,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addMau03Apli(body: addMau03ApliDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Apli = new TblMau03Apli();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.thoihanTd = parseDateOrDefault(body.thoihanTd);

    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbMau03ApliRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TbMau03ApliRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editMau03Apli(
    id: string,
    body: editMau03ApliDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Apli = await this.uow
      .TbMau03ApliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.thoihanTd = parseDateOrDefault(body.thoihanTd);
    try {
      await this.uow.TbMau03ApliRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau03Apli(id): Promise<any> {
    const _entity: TblMau03Apli = await this.uow
      .TbMau03ApliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbMau03ApliRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getMau03Pli(model: DateFilterDto): Promise<any> {
    const { yearTo, yearFrom, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbMau03PliRepo().getAll();
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      query = query.skip(offset).take(limit || 500);
      const _data = await query.orderBy((x) => x.createdDate);
      const count = await query.count();
      return {
        data: _data,
        total: count,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addMau03Pli(body: addMau03PliDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Pli = new TblMau03Pli();
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    // _entity.createdDate = new Date();
    // _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    delete _entity.createdDate;
    delete _entity.modifiredDate;
    delete _entity.idphieu;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbMau03PliRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TbMau03PliRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editMau03Pli(id: string, body: editMau03PliDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau03Pli = await this.uow
      .TbMau03PliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    try {
      await this.uow.TbMau03PliRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau03Pli(id): Promise<any> {
    const _entity: TblMau03Pli = await this.uow
      .TbMau03PliRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbMau03PliRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // lao dong nuoc ngoaoi
  async getTbLdnnMau03(model: LdnnDto): Promise<any> {
    const { yearTo, yearFrom, maTinh, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TbLdnnMau03Repo().getAll();
      let totalQuery = await query.count();
      if (isValidYear(yearFrom)) {
        const startOfYearFrom = new Date(yearFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query
          .where((x) => x.ngaylap)
          .greaterThanOrEqual(startOfYearFrom);
      }
      if (isValidYear(yearTo)) {
        const endOfYearTo = new Date(yearTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.isolatedAnd((x) =>
          x.and((x) => x.ngaylap).lessThanOrEqual(endOfYearTo),
        );
      }
      if (maTinh === '%') {
        delete model.maTinh;
      }
      if (maTinh && maTinh !== '0' && maTinh !== '%') {
        query = query.where((x) => x.matinh).equal(maTinh);
      }
      query = query.skip(offset).take(limit || 100);
      const [
        _data,
        resultTinh,
        resultQuocgia,
        resBachoc,
        resBacdtc2,
        resLHDN,
        resChucdanh,
        resNgheCv,
        resHTLV,
      ] = await Promise.all([
        query.orderBy((x) => x.createdDate),
        this.uow.TbDmTinhRepo().getAll(),
        this.uow.TbDmQuocGiaRepo().getAll(),
        this.commonService.getBachoc(),
        this.commonService.getTbDmBacDaoTaoC2(),
        this.commonService.getLoaihinhDn(),
        this.uow.TbDmChucDanhRepo().getAll(),
        this.commonService.getTblDmNgheXkld(),
        this.uow.TbDmHinhthucLamviecRepo().getAll(),
      ]);
      const mappedData = _data.map((element) => {
        const tinh = resultTinh.find((item) => item.matinh === element.matinh);
        const qg = resultQuocgia.find(
          (item) => item.maQuocGia === element.idQuocgia,
        );
        const bachoc = resBachoc.data.find(
          (item) => item.idBacHoc === element.idBacHoc,
        );
        const bacdt = resBacdtc2.data.find(
          (item) => item.idc2 === element.idChuyenmonC2,
        );
        const lhdn = resLHDN.data.find(
          (item) => item.idLhdn === element.idLhdn,
        );
        const chucdanh = resChucdanh.find(
          (item) => item.maChucDanh === element.idChucdanh,
        );
        const ngheCv = resNgheCv.data.find(
          (item) => item.id === element.idNghecongviec,
        );
        const hinhThuclv = resHTLV.find(
          (item) => item.id === element.idHinhthuclamviec,
        );
        return {
          ...element,
          tenTinh: tinh ? tinh.tentinh : null,
          tenQuocgia: qg ? qg.tenQuocGia : null,
          tenBacHoc: bachoc ? bachoc.description : null,
          tenChuyenmonC2: bacdt ? bacdt.description : null,
          tenLhdn: lhdn ? lhdn.tenLoaiHinh : null,
          tenChucdanh: chucdanh ? chucdanh.tenChucDanh : null,
          tenNghecongviec: ngheCv ? ngheCv.ten : null,
          tenHinhthuclamviec: hinhThuclv ? hinhThuclv.ten : null,
          tenThoigian:
            `Từ ngày ${moment(element.thoigiantungay).format('DD/MM/YYYY')}` +
            ' đến ngày ' +
            `${moment(element.thoigiandenngay).format('DD/MM/YYYY')}`,
        };
      });
      return {
        data: mappedData,
        total: await query.count(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addTbLdnnMau03(body: TbLdnnMau03Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau03Ldnn = new TtldMau03Ldnn();
    _entity.createdBy = _author.userName;
    Object.assign(_entity, body);
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngaycap = parseDateOrDefault(body.ngaycap);
    _entity.ngaycapphep = parseDateOrDefault(body.ngaycapphep);
    _entity.thoigiantungay = parseDateOrDefault(body.thoigiantungay);
    _entity.thoigiandenngay = parseDateOrDefault(body.thoigiandenngay);
    delete _entity.idphieu;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TbLdnnMau03Repo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TbLdnnMau03Repo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTbLdnnMau03(
    id: string,
    body: TbLdnnMau03Dto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau03Ldnn = await this.uow
      .TbLdnnMau03Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.ngaysinh = parseDateOrDefault(body.ngaysinh);
    _entity.ngaycap = parseDateOrDefault(body.ngaycap);
    _entity.ngaycapphep = parseDateOrDefault(body.ngaycapphep);
    _entity.thoigiantungay = parseDateOrDefault(body.thoigiantungay);
    _entity.thoigiandenngay = parseDateOrDefault(body.thoigiandenngay);
    try {
      await this.uow.TbLdnnMau03Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTbLdnnMau03(id): Promise<any> {
    const _entity: TtldMau03Ldnn = await this.uow
      .TbLdnnMau03Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Mẫu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TbLdnnMau03Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async updateNTDImage(
    id: string,
    imagePath: string,
  ): Promise<TblNhaTuyenDung> {
    const query = this.uow
      .TblNhaTuyenDungRepo()
      .createQueryBuilder('x')
      .where('x.idDoanhNghiep = :id', { id: id });
    const ntd = await query.getOne();
    if (!ntd) {
      throw new NotFoundException('Nhà tuyển dụng not found');
    }
    ntd.imagePath = imagePath;
    await this.uow.TblNhaTuyenDungRepo().update(ntd);
    return ntd;
  }

  async getNTDbyId(idDoanhNghiep: string): Promise<any> {
    try {
      let query = this.uow
        .TblNhaTuyenDungRepo()
        .createQueryBuilder('x')
        .where('x.idDoanhNghiep = :idDN', { idDN: idDoanhNghiep })
        .leftJoinAndSelect('x.ntdHinhthucdoanhnghiep', 'hinhthuc');
      const [resTinh, resHuyen, resXa, resQG, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        this.uow.TbDmHuyenRepo().getAll(),
        this.uow.TbDmXaRepo().getAll(),
        this.uow.TbDmQuocGiaRepo().getAll(),
        query.orderBy('x.createdDate', 'DESC').getOne(),
      ]);
      if (!_data) {
        throw new HttpException(
          {
            message: 'NTD không tồn tại trên hệ thống !',
            status: HttpStatus.NOT_FOUND,
            error: true,
            success: false,
          },
          HttpStatus.NOT_FOUND,
        );
      }
      let mappedData = (input: TblNhaTuyenDung) => {
        const tinh = resTinh.find(
          (item) => Number(item.matinh) === input?.ntdDiachithanhpho,
        );
        const huyen = resHuyen.find(
          (item) => item.mahuyen === String(input?.ntdDiachihuyen),
        );
        const xa = resXa.find(
          (item) => item.maxa === String(input?.ntdDiachixaphuong),
        );
        const qg = resQG.find(
          (item) => item.tenQuocGia === String(input?.ntdQuocgia),
        );
        const decrypt = this.encryptionService.decrypt(
          process.env.ENCRYPT_SECRET_KEY,
          input.password,
        );
        return {
          ...input,
          ntdTenTinh: tinh ? tinh.tentinh : null,
          ntdTenHuyen: huyen ? huyen.tenhuyen : null,
          ntdTenXa: xa ? xa.tenxa : null,
          idnongThonThanhThi: input.nongThonThanhThi == 'Nông thôn' ? 2 : 1,
          ntdHinhthucdoanhnghiep:
            input?.ntdHinhthucdoanhnghiep?.maHinhthuc || null,
          ntdHinhthucdoanhnghiepTen:
            input?.ntdHinhthucdoanhnghiep?.tenHinhthuc || null,
          ntdDiachithanhpho: String(input.ntdDiachithanhpho),
          idQuocGia: qg ? qg.maQuocGia : null,
          password: decrypt ? decrypt : null,
          ntdChucvu: Number(input.ntdChucvu),
          ntdThuockhucongnghiep: Number(input.ntdThuockhucongnghiep),
        };
      };
      let finalData = mappedData(_data);
      return {
        data: finalData,
        error: false,
        success: true,
      };
    } catch (error) {
      throw error;
      // throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getNTD(model: GetNTDDto): Promise<any> {
    const { ntdLoai, idStatus, search, dateFrom, dateTo, limit, page, idUv } =
      model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblNhaTuyenDungRepo()
        .createQueryBuilder('x')
        .leftJoinAndSelect('x.ntdHinhthucdoanhnghiep', 'hinhthuc')
        .orderBy('x.createdDate', 'DESC');
      const totalQuery = await query.getCount();
      if (ntdLoai >= 0 && ntdLoai < 3) {
        query = query.where('x.ntdLoai = :ntdLoai', { ntdLoai });
      }
      if (idStatus === 1) {
        query.andWhere('x.idStatus = 1');
      } else if (idStatus === 0) {
        query.andWhere('x.idStatus = 0');
      }
      if (search) {
        query = query.andWhere(
          'x.ntdTen LIKE :search OR x.ntdMadn LIKE :search OR x.ntdTentat LIKE :search',
          { search: `%${search}%` },
        );
      }

      if (isValidYear(dateFrom)) {
        const startOfdateFrom = new Date(dateFrom);
        startOfdateFrom.setHours(0, 0, 0, 0);
        query = query.andWhere('x.createdDate >= :dateFrom', {
          dateFrom: startOfdateFrom,
        });
      }

      if (isValidYear(dateTo)) {
        const endOfdateTo = new Date(dateTo);
        endOfdateTo.setHours(23, 59, 59, 999);
        query = query.andWhere('x.createdDate <= :dateTo', {
          dateTo: endOfdateTo,
        });
      }
      // let data = entities.map((entity) => {
      //   return {
      //     ...entity,
      //     maHinhthucDoanhNghiep: entity.ntdHinhthucdoanhnghiep.maHinhthuc,
      //     tenHinhthucDoanhNghiep: entity.ntdHinhthucdoanhnghiep.tenHinhthuc,
      //   };
      // });
      if (idUv) {
        const dataUv = await this.uow
          .TblHoSoUngVienRepo()
          .getById(idUv)
          .include((x) => x.uvnvNganhnghe);
        if (!dataUv) {
          return new HttpException(
            'Không tìm thấy ứng viên !',
            HttpStatus.NOT_FOUND,
          );
        }
        const nganhNghe = dataUv.uvnvNganhnghe.nganhId;
        const nganhNgheTen = dataUv.uvnvNganhnghe.nganhTen;
        const listTuyendung = await this.uow
          .TblTuyenDungRepo()
          .getAll()
          .include((x) => x.tdNganhnghe)
          .include((x) => x.idDoanhNghiep)
          .where((x) => x.tdNganhnghe.nganhId)
          .equal(nganhNghe)
          .and((x) => x.tdSoluong)
          .greaterThan(0);
        const listDNIds =
          listTuyendung &&
          listTuyendung.map((x) => x.idDoanhNghiep.idDoanhNghiep);
        const query = await this.getNTDByIds(listDNIds);
        return {
          data: query,
          total: query?.length,
          success: true,
          error: false,
          message: 'Get Nhatuyendung with IDUV',
          nganhNghe,
          nganhNgheTen,
        };
      }
      query = query.skip(offset).take(limit || 100);
      const [resTinh, resHuyen, resXa, resQG, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        this.uow.TbDmHuyenRepo().getAll(),
        this.uow.TbDmXaRepo().getAll(),
        this.uow.TbDmQuocGiaRepo().getAll(),
        query.orderBy('x.createdDate', 'DESC').getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const tinh = resTinh.find(
          (item) => Number(item.matinh) === element.ntdDiachithanhpho,
        );
        const huyen = resHuyen.find(
          (item) => item.mahuyen === String(element.ntdDiachihuyen),
        );
        const xa = resXa.find(
          (item) => item.maxa === String(element.ntdDiachixaphuong),
        );
        const qg = resQG.find(
          (item) => item.tenQuocGia === String(element.ntdQuocgia),
        );
        const decrypt = this.encryptionService.decrypt(
          process.env.ENCRYPT_SECRET_KEY,
          element.password,
        );
        return {
          ...element,
          ntdTenTinh: tinh ? tinh.tentinh : null,
          ntdTenHuyen: huyen ? huyen.tenhuyen : null,
          ntdTenXa: xa ? xa.tenxa : null,
          idnongThonThanhThi: element.nongThonThanhThi == 'Nông thôn' ? 2 : 1,
          ntdHinhthucdoanhnghiep: element.ntdHinhthucdoanhnghiep?.maHinhthuc,
          ntdHinhthucdoanhnghiepTen:
            element.ntdHinhthucdoanhnghiep?.tenHinhthuc,
          ntdDiachithanhpho: String(element.ntdDiachithanhpho),
          idQuocGia: qg ? qg.maQuocGia : null,
          password: decrypt ? decrypt : null,
          ntdChucvu: Number(element.ntdChucvu),
          ntdThuockhucongnghiep: Number(element.ntdThuockhucongnghiep),
        };
      });
      const count = await query.getCount();
      return {
        data: mappedData,
        total: count,
        page,
        limit,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // loai bo? DN XKLD
  private async getNTDByIds(ids: string[]): Promise<any> {
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const query = await this.uow
        .TblNhaTuyenDungRepo()
        .createQueryBuilder('h')
        .where('h.idDoanhNghiep IN (:...ids)', { ids })
        // .andWhere('h.ntd_Loai != 2')
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching HosoNTD by IDs:', error);
      throw new Error('Failed to fetch HosoNTD records.');
    }
  }

  private async getTDByIds(ids: string[]): Promise<any> {
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const query = this.uow
        .TblTuyenDungRepo()
        .createQueryBuilder('tuyenDung')
        .innerJoinAndSelect('tuyenDung.idDoanhNghiep', 'nhaTuyenDung')
        .where('nhaTuyenDung.idDoanhNghiep IN (:...ids)', { ids });
      const data = await query.getMany();
      return data;
    } catch (error) {
      console.error('Error fetching TuyenDung by IDs:', error);
      throw new Error('Failed to fetch TuyenDung records.');
    }
  }

  async addNTD(body: addNTDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblNhaTuyenDung = new TblNhaTuyenDung();
    _entity.createdBy = _author.userName;
    if (body.idnongThonThanhThi === 1) {
      body.nongThonThanhThi = 'Thành thị';
    } else if (body.idnongThonThanhThi === 2) {
      body.nongThonThanhThi = 'Nông thôn';
    }
    delete body.idnongThonThanhThi;
    Object.assign(_entity, body);
    _entity.password = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      body.password,
    );
    if (body.ntdHinhthucdoanhnghiep) {
      const relatedEntity = await this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .getOne()
        .where((x) => x.maHinhthuc)
        .equal(body.ntdHinhthucdoanhnghiep);
      if (!relatedEntity) {
        throw new HttpException(
          'Hình thức doanh nghiệp không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.ntdHinhthucdoanhnghiep = relatedEntity;
    }
    _entity.ntdDiachithanhpho = Number(body.ntdDiachithanhpho);
    if (body.idQuocGia) {
      const relatedEntity = await this.uow
        .TbDmQuocGiaRepo()
        .getOne()
        .where((x) => x.maQuocGia)
        .equal(body.idQuocGia);
      if (!relatedEntity) {
        throw new HttpException(
          'Quốc gia không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.ntdQuocgia = relatedEntity.tenQuocGia;
    }

    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblNhaTuyenDungRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    _entity.idStatus = body.idStatus;

    const _checkMst = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.mst)
      .equal(_entity.mst)
      .or((x) => x.username)
      .equal(_entity.username);
    if (_checkMst) {
      throw new HttpException(
        'Mã số thuế hoặc Mã NTD đã tồn tại !',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TblNhaTuyenDungRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editNTD(id: string, body: editNTDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblNhaTuyenDung = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Doanh nghiệp không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    if (body.idDoanhNghiep) {
      delete body.idDoanhNghiep;
    }
    Object.assign(_entity, body);
    if (body.password.length > 32) {
      throw new HttpException(
        'Mật khẩu không được vượt quá 32 ký tự.',
        HttpStatus.BAD_REQUEST,
      );
    }
    if (body.idQuocGia) {
      const relatedEntity = await this.uow
        .TbDmQuocGiaRepo()
        .getOne()
        .where((x) => x.maQuocGia)
        .equal(body.idQuocGia);
      if (!relatedEntity) {
        throw new HttpException(
          'Quốc gia không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.ntdQuocgia = relatedEntity.tenQuocGia;
    }
    if (body.ntdHinhthucdoanhnghiep) {
      const relatedEntity = await this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .getOne()
        .where((x) => x.maHinhthuc)
        .equal(body.ntdHinhthucdoanhnghiep);
      if (!relatedEntity) {
        throw new HttpException(
          'Hình thức doanh nghiệp không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.ntdHinhthucdoanhnghiep = relatedEntity;
    }

    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    // delete _entity.idDoanhNghiep;
    _entity.password = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      body.password,
    );
    try {
      await this.uow.TblNhaTuyenDungRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteNTD(id: string): Promise<any> {
    const _entity: TblNhaTuyenDung = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Doanh nghiệp không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblNhaTuyenDungRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // LD Khuyet tat
  async getLDKT(): Promise<any> {
    try {
      // Build the initial query with aliasing the join
      let query = this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('hoso')
        .leftJoinAndSelect('hoso.uvTinhtrangtantat', 'tinhtrang')
        .where('tinhtrang.tantatId != :tantanValue', { tantanValue: 7 })
        // .andWhere('tinhtrang.tantatId < :maxValue', { maxValue: 7 })
        .leftJoinAndSelect('hoso.idDanToc', 'dantoc')
        .leftJoinAndSelect('hoso.uvDoituongchinhsach', 'doituong')
        .leftJoinAndSelect('hoso.uvnvNganhnghe', 'nganhnghe')
        .leftJoinAndSelect('hoso.uvnvVitrimongmuon', 'vitri');

      const queryResult = query.orderBy('hoso.createdDate', 'DESC').getMany();
      const [resultHoGD, _data] = await Promise.all([
        this.uow.TbDmHogiadinhRepo().getAll(),
        queryResult,
      ]);
      const mappedData = _data.map((element) => {
        const hoGiadinh = resultHoGD.find(
          (item) => item.maho === element.mahoGd,
        );
        return {
          ...element,
          tenChuho: hoGiadinh ? hoGiadinh.tenchuho : null,
        };
      });

      let total = await query.getCount();
      const data = mappedData.map((item) => ({
        ...item,
        tenDt: item.idDanToc.tenDt,
        idDanToc: item.idDanToc.idDt,
        uvnvNganhnghe: item.uvnvNganhnghe.nganhTen,
        uvnvNganhngheId: item.uvnvNganhnghe.nganhId,
        uvnvVitrimongmuon: item.uvnvVitrimongmuon.tenChucDanh,
        uvnvVitrimongmuonId: item.uvnvVitrimongmuon.maChucDanh,
        uvTinhtrangtantat: item.uvTinhtrangtantat.tantatTen,
        uvTinhtrangtantatId: item.uvTinhtrangtantat.tantatId,
        uvDoituongchinhsach: item.uvDoituongchinhsach.dtcsTen,
        uvDoituongchinhsachId: item.uvDoituongchinhsach.dtcsId,
        ngaydangtin: item.createdDate,
        statusDuyet: item.uvDuyet,
        luotGtvl: item.interviewed,
      }));
      return {
        data: data,
        total: total,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getLDKTDoituongCS(model: SearchBaseDto): Promise<any> {
    const { limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblMau01Tt11Repo()
        .createQueryBuilder('x')
        .where('x.idDoituong != 1')
        .orderBy('x.displayOrder', 'DESC')
        .addOrderBy('x.createdDate', 'DESC')
        .skip(offset)
        .take(limit);
      const totalQuery = await query.getCount();

      const [resNganh, resNhomnganh, resDoituong, resBachoc, _data] =
        await Promise.all([
          this.uow.TbDmNganhRepo().getAll(),
          this.uow.TbDmChuyenMonRepo().getAll(),
          this.uow.TbDmDoituongRepo().getAll(),
          this.uow.TbDmBacHocDaotaoRepo().getAll(),
          query.getMany(),
        ]);
      // const _data = await query.getMany();
      const mappedData = _data.map((element) => {
        const nganh = resNganh.find((item) => item.nganhId === element.nganhId);
        const nhomNganh = resNhomnganh.find(
          (item) => item.maChuyenMon === element.idngheDt,
        );
        const doiTuong = resDoituong.find(
          (item) => item.dtcsId === element.idDoituong,
        );
        const bacHoc = resBachoc.find(
          (item) => item.idBacHoc === element.idBacHoc,
        );
        return {
          // ...element,
          id: element.idphieu,
          idDoanhNghiep: element.idDn,
          tenDoanhNghiep: element.tenDn,
          thongTinTD: element.tenCv,
          nganhNgheTD: nganh ? nganh.nganhTen : null,
          nhomNganhTD: nhomNganh ? nhomNganh.tenChuyenMon : null,
          viTriTD: element.tenCv,
          soLuongTD: element.soluong,
          doiTuongCS: doiTuong ? doiTuong.dtcsTen : null,
          yeuCauDT: bacHoc ? bacHoc.description : null,
          ngayNhanHS: element.ngaylap,
          ngayHetHan: element.isDenKhiTuyenXong ? null : element.thoihanTd,
          createdBy: element.createdBy,
          createdDate: element.createdDate,
          modifiredBy: element.modifiredBy,
          modifiredDate: element.modifiredDate,
          displayOrder: element.displayOrder,
          status: element.status,
        };
      });
      return {
        data: mappedData,
        // total: _data.length,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getLDKTChapnoi(model: SearchDanhmucDto): Promise<any> {
    const { limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      const query = this.uow
        .TblChapNoiRepo()
        .getAll()
        .orderBy((x) => x.createdDate)
        .skip(offset)
        .take(limit || 100);
      const totalQuery = await query.count();
      const [resKieuChapnoi, resKQChapnoi, _data] = await Promise.all([
        this.uow.TblChapNoiKieuRepo().getAll(),
        this.uow.TblChapNoiKetQuaRepo().getAll(),
        query,
      ]);
      // doanhNghiepById
      const uniqueIdDN = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep)),
      );
      const resDN =
        uniqueIdDN.length > 0 ? await this.getNTDByIds(uniqueIdDN) : [];
      const mappedData = _data.map((element) => {
        const dn = resDN.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep,
        );
        const kieuChapnoi = resKieuChapnoi.find(
          (item) => item.idKieuChapNoi === element.idKieuChapNoi,
        );
        const ketquaChapnoi = resKQChapnoi.find(
          (item) => item.id === element.idKetQua,
        );
        return {
          ...element,
          tenDoanhNghiep: dn ? dn.ntdTen : null,
          tenKieuChapnoi: kieuChapnoi ? kieuChapnoi.tenKieuChapNoi : null,
          tenKetQua: ketquaChapnoi ? ketquaChapnoi.description : null,
        };
      });
      return {
        data: mappedData,
        total: query.count(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  //  Theodoi VL
  async getTheodoiVL(model: DatesFilterDto): Promise<any> {
    const { dateFrom, dateTo, limit, page } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblM04Plin23Repo()
        .createQueryBuilder('t')
        .leftJoinAndSelect('t.idUv', 'uv');
      const totalQuery = await query.getCount();
      if (isValidYear(dateFrom)) {
        const startOfYearFrom = new Date(dateFrom);
        startOfYearFrom.setHours(0, 0, 0, 0);
        query = query.andWhere('t.createdDate >= :dateFrom', {
          yearFrom: startOfYearFrom,
        });
      }
      if (isValidYear(dateTo)) {
        const endOfYearTo = new Date(dateTo);
        endOfYearTo.setHours(23, 59, 59, 999);
        query = query.andWhere('t.createdDate <= :dateTo', {
          yearTo: endOfYearTo,
        });
      }
      query = query.skip(offset).take(limit || 50);
      const [resChucdanh, resNganh, resMucluong, resLoaiHd, _data] =
        await Promise.all([
          this.uow.TbDmChucDanhRepo().getAll(),
          this.uow.TbDmNganhRepo().getAll(),
          this.uow.TbDmMucLuongRepo().getAll(),
          this.uow.TbDmLoaihdldRepo().getAll(),
          query.orderBy('t.createdDate', 'DESC').getMany(),
        ]);
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.idUv?.id)),
      );
      const resUv =
        uniqueIdUv.length > 0
          ? await this.nghiepvuService.getHosoUvByIds(uniqueIdUv)
          : [];

      const uniqueIdDN = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep)),
      );
      const resDN =
        uniqueIdDN.length > 0 ? await this.getNTDByIds(uniqueIdDN) : [];
      const mappedData = _data.map((element) => {
        const uv = resUv.find((item) => item.id === element.idUv?.id);
        const dn = resDN.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep,
        );
        const cd = resChucdanh.find(
          (item) => item.maChucDanh === element.idChucdanh,
        );
        const nganh = resNganh.find((item) => item.nganhId === element.nganhId);
        const ml = resMucluong.find(
          (item) => item.idMucLuong === element.IdMucLuong,
        );
        const lhd = resLoaiHd.find((item) => item.id === element.idLoaiDhld);
        return {
          ...element,
          idUv: uv ? uv.id : null,
          maHoso: uv ? uv.maHoSo : null,
          ungVien: uv ? uv.uvHoten : null,
          doanhNghiep: dn ? dn.ntdTen : null,
          chucDanh: cd ? cd.tenChucDanh : null,
          Nganh: nganh ? nganh.nganhTen : null,
          mucLuong: ml ? ml.tenMucLuong : null,
          loaiHdld: lhd ? lhd.ten : null,
        };
      });

      return {
        data: mappedData,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addTheodoiVL(body: addTheodoiVLDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM04Plin23 = new TblM04Plin23();
    Object.assign(_entity, body);
    _entity.ngay = parseDateOrDefault(body.ngay);
    _entity.ngayQd = parseDateOrDefault(body.ngayQd);
    _entity.ngaybatdau = parseDateOrDefault(body.ngaybatdau);
    _entity.ngayketthuc = parseDateOrDefault(body.ngayketthuc);
    _entity.ngayktthucte = parseDateOrDefault(body.ngayktthucte);
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblM04Plin23Repo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    _entity.status = body.status;
    if (body.idUv) {
      const relatedEntity = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idUv);
      if (!relatedEntity) {
        throw new HttpException(
          'Ứng viên không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idUv = relatedEntity;
    }
    try {
      const res = await this.uow.TblM04Plin23Repo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTheodoiVL(id: string, body: addTheodoiVLDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM04Plin23 = await this.uow
      .TblM04Plin23Repo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    const bodyData: any = body;
    delete bodyData.maHoso;
    delete bodyData.ungVien;
    delete bodyData.doanhNghiep;
    delete bodyData.chucDanh;
    delete bodyData.Nganh;
    delete bodyData.mucLuong;
    delete bodyData.loaiHdld;
    Object.assign(_entity, bodyData);
    _entity.ngay = parseDateOrDefault(body.ngay);
    _entity.ngayQd = parseDateOrDefault(body.ngayQd);
    _entity.ngaybatdau = parseDateOrDefault(body.ngaybatdau);
    _entity.ngayketthuc = parseDateOrDefault(body.ngayketthuc);
    _entity.ngayktthucte = parseDateOrDefault(body.ngayktthucte);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    if (body.idUv) {
      const relatedEntity = await this.uow
        .TblHoSoUngVienRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idUv);
      if (!relatedEntity) {
        throw new HttpException(
          'Ứng viên không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idUv = relatedEntity;
    }
    try {
      await this.uow.TblM04Plin23Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTheodoiVL(id: string): Promise<any> {
    const _entity: TblM04Plin23 = await this.uow
      .TblM04Plin23Repo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM04Plin23Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Bao cao hoat dong
  async getBaocaoHD(model: BaocaoHDDto): Promise<any> {
    const { kybaocao, option } = model;
    try {
      let query = this.uow.TblM05Plin23Repo().createQueryBuilder('baocao');
      // .leftJoinAndSelect('baocao.tblM05Infos', 'info')
      // .leftJoinAndSelect('baocao.tblM05solieus', 'solieu');
      if (kybaocao === 0) {
        query = query.where('baocao.nam = :option', { option });
      } else if (kybaocao === 1) {
        if (option === 1) {
          query = query.where('baocao.thang <= 7 AND baocao.thang >= 1');
        } else if (option === 2) {
          query = query.where('baocao.thang > 7 AND baocao.thang <= 12');
        }
      } else if (kybaocao === 2) {
        if (option === 1) {
          query = query.where('baocao.thang >= 1 AND baocao.thang <= 3');
        } else if (option === 2) {
          query = query.where('baocao.thang > 3 AND baocao.thang <= 6');
        } else if (option === 3) {
          query = query.where('baocao.thang > 6 AND baocao.thang <= 9');
        } else if (option === 4) {
          query = query.where('baocao.thang > 9 AND baocao.thang <= 12');
        }
      } else if (kybaocao === 3) {
        query = query.where('baocao.thang = :option', { option: option });
      }

      // let query = this.uow
      //   .TblM05Plin23Repo()
      //   .getAll()
      //   .include((x) => x.tblM05Infos)
      //   .include((x) => x.tblM05solieus);

      // const [
      //   resUv,
      //   resDN,
      //   resChucdanh,
      //   resNganh,
      //   resMucluong,
      //   resLoaiHd,
      //   _data,
      // ] = await Promise.all([
      //   this.uow.TblHoSoUngVienRepo().getAll(),
      //   this.uow.TblNhaTuyenDungRepo().getAll(),
      //   this.uow.TbDmChucDanhRepo().getAll(),
      //   this.uow.TbDmNganhRepo().getAll(),
      //   this.uow.TbDmMucLuongRepo().getAll(),
      //   this.uow.TbDmLoaihdldRepo().getAll(),
      //   query,
      // ]);
      // const mappedData = _data.map((element) => {
      //   const uv = resUv.find((item) => item.id === element.idUv);
      //   const dn = resDN.find((item) => item.idDoanhNghiep === element.idDn);
      //   const cd = resChucdanh.find(
      //     (item) => item.maChucDanh === element.idChucdanh,
      //   );
      //   const nganh = resNganh.find((item) => item.nganhId === element.idNganh);
      //   const ml = resMucluong.find(
      //     (item) => item.idMucLuong === element.IdMucLuong,
      //   );
      //   const lhd = resLoaiHd.find((item) => item.id === element.idLoaiDhld);
      //   return {
      //     ...element,
      //     ungVien: uv ? uv.uvHoten : null,
      //     doanhNghiep: dn ? dn.ntdTen : null,
      //     chucDanh: cd ? cd.tenChucDanh : null,
      //     Nganh: nganh ? nganh.nganhTen : null,
      //     mucLuong: ml ? ml.tenMucLuong : null,
      //     loaiHdld: lhd ? lhd.ten : null,
      //   };
      // });

      return {
        data: await query.getMany(),
        total: await query.getCount(),
        totalQuery: await query.getCount(),
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  private async getMenuBaocaoHD() {}

  async addBaocaoHdMenuI(id: string) {
    try {
      const getId = (await this.uow.TblM05Plin23Repo().getOne()).idPhieu;
      if (getId) {
        const info = await this.uow
          .TblM05InfoRepo()
          .getAll()
          .where((x) => x.idphieu)
          .equal(getId);

        const lastRecord = await this.uow
          .TblM05InfoRepo()
          .createQueryBuilder('a')
          .select('a.id')
          .orderBy('a.id', 'DESC')
          .limit(1)
          .getOne();

        const idPhieu2 = await this.uow
          .TblM05Plin23Repo()
          .createQueryBuilder('p2')
          .where('p2.idPhieu = :idp', { idp: id })
          .getOne();
        const lastId = lastRecord ? lastRecord.id : 0;

        const remapInfo = info.map((x, index) => {
          const newId = lastId + index + 1;
          return {
            ...x,
            id: newId,
            idphieu: id,
            soluong: 0,
            soluongDh: 0,
            soluongCd: 0,
            soluongKhac: 0,
            status: true,
            idphieu2: idPhieu2,
          };
        });
        return remapInfo;
        // const createdRecords = await this.uow
        //   .TblM05InfoRepo()
        //   .createQueryBuilder('ab')
        //   .insert()
        //   .into('TblM05Info')
        //   .values(remapInfo)
        //   .execute();
        // return createdRecords;
      }
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addBaocaoHD(body: addBaocaoHDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM05Plin23 = new TblM05Plin23();
    Object.assign(_entity, body);
    _entity.ngay = parseDateOrDefault(body.ngay);
    _entity.ngayduyetTp = parseDateOrDefault(body.ngayduyetTp);
    _entity.ngayduyetLd = parseDateOrDefault(body.ngayduyetLd);
    _entity.ngayduyetSo = parseDateOrDefault(body.ngayduyetSo);
    _entity.createBy = _author.userName;
    _entity.modifyBy = _author.userName;
    _entity.createDate = new Date();
    _entity.modifyDate = new Date();
    _entity.status = body.status;
    try {
      const res = await this.uow.TblM05Plin23Repo().create(_entity);
      const newId = res.idPhieu;

      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editBaocaoHD(id: string, body: addBaocaoHDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblM05Plin23 = await this.uow
      .TblM05Plin23Repo()
      .getOne()
      .where((x) => x.idPhieu)
      .equal(id)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    const bodyData: any = body;
    Object.assign(_entity, bodyData);
    _entity.ngay = parseDateOrDefault(body.ngay);
    _entity.ngayduyetTp = parseDateOrDefault(body.ngayduyetTp);
    _entity.ngayduyetLd = parseDateOrDefault(body.ngayduyetLd);
    _entity.ngayduyetSo = parseDateOrDefault(body.ngayduyetSo);
    _entity.createBy = _author.userName;
    _entity.modifyBy = _author.userName;
    _entity.createDate = new Date();
    _entity.modifyDate = new Date();
    _entity.status = body.status;
    try {
      await this.uow.TblM05Plin23Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteBaocaoHD(id: string): Promise<any> {
    const _entity: TblM05Plin23 = await this.uow
      .TblM05Plin23Repo()
      .getOne()
      .where((x) => x.idPhieu)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblM05Plin23Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getKetquaTHNV(id: string): Promise<any> {
    if (typeof id == 'number') {
      id = String(id);
    }
    try {
      const query = this.uow
        .TblM05solieuRepo()
        .getAll()
        .where((x) => x.idphieu)
        .equal(id);
      const total = await query.count();
      const docs = await query;
      // const data = buildHierarchy(docs);
      // const data = buildTree(docs);
      const summary = docs.reduce(
        (acc, item) => {
          acc.sumkehoach += item.kehoach || 0;
          acc.sumkytruoc += item.kytruoc || 0;
          acc.sumkybaocao += item.kybaocao || 0;
          return acc;
        },
        { sumkehoach: 0, sumkytruoc: 0, sumkybaocao: 0 },
      );
      return { data: docs, total, summary };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async suaKetquaTHNV(model: editKqthnvDto): Promise<any> {
    let {
      id,
      idphieu,
      chitieu,
      donvi,
      kehoach,
      kybaocao,
      kytruoc,
      status,
      thutu,
    } = model;
    if (typeof id == 'number') {
      id = String(id);
    }
    try {
      const query = this.uow
        .TblM05solieuRepo()
        .getOne()
        .where((x) => x.id)
        .equal(id)
        .and((x) => x.idphieu)
        .equal(idphieu);
      const docs = await query;
      // const data = buildHierarchy(docs);
      // const data = buildTree(docs);
      docs.chitieu = chitieu;
      docs.donvi = donvi;
      docs.kehoach = kehoach;
      docs.kybaocao = kybaocao;
      docs.kytruoc = kytruoc;
      docs.status = status;
      docs.thutu = thutu;
      await this.uow.TblM05solieuRepo().update(docs);
      return {
        // data: res,
        message: 'Sửa thành công!',
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getKetquaInfo(id: string): Promise<any> {
    if (typeof id == 'number') {
      id = String(id);
    }
    try {
      const query = this.uow
        .TblM05InfoRepo()
        .getAll()
        .where((x) => x.idphieu)
        .equal(id);
      const total = await query.count();
      const docs = await query;

      const summary = docs.reduce(
        (acc, item) => {
          acc.soluong += item.soluong || 0;
          acc.soluongDh += item.soluongDh || 0;
          acc.soluongCd += item.soluongCd || 0;
          acc.soluongKhac += item.soluongKhac || 0;
          return acc;
        },
        { soluong: 0, soluongDh: 0, soluongCd: 0, soluongKhac: 0 },
      );
      // const data = buildHierarchy(docs);
      // const data = buildTree(docs);
      return { data: docs, total, summary };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // Nhu cau td 01
  async getNhucauTD(model: Mau01TT11Dto): Promise<any> {
    const { page, limit, dateFrom, dateTo } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TblMau01Tt11Repo().createQueryBuilder('nhucau');
      const total = await query.getCount();
      const formatDateFrom =
        dateFrom && moment(dateFrom, 'DD-MM-YYYY').toDate();
      const formatDateTo = dateTo && moment(dateTo, 'DD-MM-YYYY').toDate();
      // .leftJoinAndSelect('nhucau.tblM05solieus', 'solieu');
      if (dateFrom) {
        query = query.where('nhucau.ngaylap >= :dateFrom', {
          dateFrom: formatDateFrom,
        });
      }
      if (dateTo) {
        query = query.andWhere('nhucau.ngaylap <= :dateTo', {
          dateTo: formatDateTo,
        });
      }
      query = query.skip(offset).take(limit || 50);
      const [resLHDN, _data] = await Promise.all([
        this.uow.TbDmLoaiHinhDoanhNghiepRepo().getAll(),
        query.orderBy('nhucau.createdDate', 'DESC').getMany(),
      ]);
      // let resTD = await this.uow.TblTuyenDungRepo().getAll();
      // const mappedData = _data.map((element) => {
      //   const idTd = resTD.find(
      //     (item) => item.idTuyenDung === element.idTuyenDung,
      //   );
      //   return {
      //     ...element,
      //     tdCongviec: idTd ? idTd : null,
      //   };
      // });
      const mappedData = _data.map((element) => {
        const lhdn = resLHDN.find((item) => item.idLhdn === element.idLhdn);
        return {
          ...element,
          tenLhdn: lhdn ? lhdn.tenLoaiHinh : null,
        };
      });
      return {
        data: mappedData,
        total: await query.getCount(),
        totalQuery: total,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getNhucauTDChitiet(model: getTuyendung): Promise<any> {
    const res = await this.nghiepvuService.getTuyendung(model);
    return res;
    // try {
    //   let query = await this.uow
    //     .TblMau01Tt11Repo()
    //     .getAll()
    //     .where((x) => x.idphieu)
    //     .equal(idDoanhNghiep);
    //   if (!query || query?.length === 0) {
    //     return new HttpException(ErrorConstant.NOT_FOUND, HttpStatus.NOT_FOUND);
    //   }
    //   const idTuyenDungList = query.map((record) => record.idTuyenDung);
    //   const resTD = await Promise.all(
    //     idTuyenDungList.map((idTuyenDung) =>
    //       this.uow
    //         .TblTuyenDungRepo()
    //         .getOne()
    //         .where((x) => x.idTuyenDung)
    //         .equal(idTuyenDung)
    //         .include((x) => x.idDoanhNghiep),
    //     ),
    //   );
    //   const mapData = resTD.map((item) => {
    //     const {
    //       idDoanhNghiep,
    //       ntdMadn,
    //       ntdTentat,
    //       ntdTen,
    //       mst,
    //       ntdDiachichitiet,
    //       ntdNguoilienhe,
    //       ntdChucvu,
    //       ntdDienthoai,
    //     } = item.idDoanhNghiep || {};

    //     return {
    //       ...item,
    //       idDoanhNghiep,
    //       ntdMadn,
    //       ntdTentat,
    //       ntdTen,
    //       mst,
    //       ntdDiachichitiet,
    //       ntdNguoilienhe,
    //       ntdChucvu,
    //       ntdDienthoai,
    //     };
    //   });
    //   return {
    //     data: mapData,
    //     status: HttpStatus.OK,
    //     error: false,
    //     success: true,
    //   };
    // } catch (error) {
    //   throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    // }
  }

  async getNhucauTDChitiet2(id: string): Promise<any> {
    const idDn = id;
    try {
      let query = await this.uow
        .TblDKySgdRepo()
        .getAll()
        .where((x) => x.idDoanhnghiep)
        .equal(idDn);
      if (!query || query?.length === 0) {
        return {
          data: [],
          status: HttpStatus.OK,
          error: false,
          success: true,
        };
      }
      const idList = query.map((record) => record.id);
      const resNK = await Promise.all(
        idList.map((id) =>
          this.uow
            .TblDKySgdRepo()
            .getOne()
            .where((x) => x.id)
            .equal(id)
            .include((x) => x.dksgddmPhiengiaodichlan),
        ),
      );

      const mappedData = resNK.map((element) => {
        if (
          (element.dksgddmPhiengiaodichlan &&
            element.dksgddmPhiengiaodichlan?.pgdTen !== null) ||
          element.dksgddmPhiengiaodichlan?.pgdTen !== undefined
        ) {
          ({
            ...element,
            tenPhienGd: element?.dksgddmPhiengiaodichlan?.pgdTen,
            duyet: element.dksgdDuyet && element.dksgdDuyet?.tenTrangThai,
          });
        } else {
          return [];
        }
      });
      return {
        data: mappedData,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getNhucauTDChitiet3(id: string): Promise<any> {
    const idDn = id;
    try {
      let query = await this.uow
        .TblChapNoiRepo()
        .getAll()
        .where((x) => x.idDoanhNghiep)
        .equal(idDn);
      if (!query || query?.length === 0) {
        return {
          data: [],
          status: HttpStatus.OK,
          error: false,
          success: true,
        };
      }
      const idDNList = query.map((record) => record.idDoanhNghiep);
      const idTDList = query.map((record) => record.idTuyenDung);
      const resTDChapnoi = await Promise.all(
        idDNList.map((idDn) =>
          this.uow
            .TblChapNoiRepo()
            .getOne()
            .where((x) => x.idDoanhNghiep)
            .equal(idDn),
        ),
      );
      const [resKQ, nganhNghe, kieuChapnoi] = await Promise.all([
        this.uow.TblChapNoiKetQuaRepo().getAll(),
        this.uow.TbDmNganhRepo().getAll(),
        this.uow.TblChapNoiKieuRepo().getAll(),
      ]);
      const uniqueIdUv = Array.from(
        new Set(resTDChapnoi.map((element) => element.idUngVien)),
      );
      const resUv =
        uniqueIdUv.length > 0
          ? await this.nghiepvuService.getHosoUvByIds(uniqueIdUv)
          : [];

      const resTD =
        idTDList.length > 0
          ? await this.nghiepvuService.getTuyendungByIds(idTDList)
          : [];
      const mappedData = resTDChapnoi.map((element) => {
        const reskq = resKQ.find((item) => item.id === element.idKetQua);
        const uv = resUv.find((item) => item.id === element.idUngVien);
        const td: TblTuyenDung = resTD.find(
          (item) => item.idTuyenDung === element.idTuyenDung,
        );
        const nganh = nganhNghe.find(
          (item) => item.nganhId === td.tdNganhnghe?.nganhId,
        );
        const kieuCn = kieuChapnoi.find(
          (item) => item.idKieuChapNoi === element.idKieuChapNoi,
        );
        return {
          ...element,
          tenUngvien: uv ? uv.uvHoten : null,
          viTriTuyen: td ? td.tdTieude : null,
          nganhNgheTD: nganh ? nganh.nganhTen : null,
          tenKetqua: reskq ? reskq.description : null,
          tenKieuChapnoi: kieuCn ? kieuCn.tenKieuChapNoi : null,
        };
      });
      return {
        data: mappedData,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addNhucauTD(body: NCLDM011TT11Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau01Tt11 = new TblMau01Tt11();
    Object.assign(_entity, body);
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.thoihanTd = parseDateOrDefault(body.thoihanTd);
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblMau01Tt11Repo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    _entity.status = body.status;

    // const _checkMst = await this.uow
    //   .TblNhaTuyenDungRepo()
    //   .getOne()
    //   .where((x) => x.mst)
    //   .equal(_entity.mst)
    //   .or((x) => x.username)
    //   .equal(_entity.username);
    // if (_checkMst) {
    //   throw new HttpException(
    //     'Mã số thuế hoặc Mã NTD đã tồn tại !',
    //     HttpStatus.INTERNAL_SERVER_ERROR,
    //   );
    // }
    try {
      const res = await this.uow.TblMau01Tt11Repo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editNhucauTD(
    idphieu: string,
    body: NCLDM011TT11Dto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblMau01Tt11 = await this.uow
      .TblMau01Tt11Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(idphieu)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    _entity.thoihanTd = parseDateOrDefault(body.thoihanTd);
    try {
      await this.uow.TblMau01Tt11Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteNhucauTD(idphieu: string): Promise<any> {
    const _entity: TblMau01Tt11 = await this.uow
      .TblMau01Tt11Repo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(idphieu);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TblMau01Tt11Repo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Nhu cau td 02
  async getNhucauTD02(model: Mau02TT01Dto): Promise<any> {
    const { page, limit, dateFrom, dateTo, matinh, mahuyen, maxa, dieuKien } =
      model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TtldMau02cauRepo()
        .createQueryBuilder('nhucau')
        .orderBy('nhucau.createdDate', 'DESC')
        .skip(offset)
        .take(limit || 100);
      const totalQuery = await query.getCount();
      // .leftJoinAndSelect('nhucau.tblM05solieus', 'solieu');
      if (dateFrom) {
        query = query.where('nhucau.ngaylap >= :dateFrom', {
          dateFrom: moment(dateFrom, 'DD-MM-YYYY').toDate(),
        });
      }
      if (dateTo) {
        query = query.andWhere('nhucau.ngaylap <= :dateTo', {
          dateTo: moment(dateTo, 'DD-MM-YYYY').toDate(),
        });
      }
      if (matinh === '%') {
        delete model.matinh;
      }
      if (matinh && matinh !== '0' && matinh !== '%') {
        query = query.where('nhucau.matinh = :matinh', { matinh });
      }
      if (mahuyen && mahuyen !== '0' && mahuyen !== '%') {
        query = query.where('nhucau.mahuyen = :mahuyen', { mahuyen });
      }
      if (maxa && maxa !== '0' && maxa !== '%') {
        query = query.where('nhucau.maxa = :maxa', { maxa });
      }
      if (dieuKien === true) {
        query = query.where('nhucau.socantuyen6t >= 0');
      }
      const [resQuymo, resLHDN, NKt, _data] = await Promise.all([
        this.uow.TbDmQuymoLdRepo().getAll(),
        this.uow.TbDmLoaiHinhDoanhNghiepRepo().getAll(),
        this.uow.TbDmNNKinhteRepo().getAll(),
        query.getMany(),
      ]);
      const uniqueIdDN = Array.from(
        new Set(_data.map((element) => element.idDoanhnghiep)),
      );
      const resDn =
        uniqueIdDN.length > 0 ? await this.getTDByIds(uniqueIdDN) : [];
      const mappedData = _data.map((element) => {
        const resQm = resQuymo.find((item) => item.idQuymo === element.idQuymo);
        const lhdn = resLHDN.find((item) => item.idLhdn === element.idLhdn);
        const nkt = NKt.find((item) => item.idNkt === element.idNkt);
        const dn = resDn.find(
          (item) => item.idDoanhNghiep?.idDoanhNghiep === element.idDoanhnghiep,
        );
        return {
          ...element,
          tenQuymo: resQm ? resQm.tenQuymo : null,
          tenLhdn: lhdn ? lhdn.tenLoaiHinh : null,
          nganhNgheTD: nkt ? nkt.tenNganhKt : null,
          soluongDangtuyen: dn ? dn.tdSoluong : 0,
          duyet: dn ? dn.tdDuyet : false,
        };
      });
      return {
        data: mappedData,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addNhucauTD02(body: addNCLDM02TT01Dto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau02cau = new TtldMau02cau();
    Object.assign(_entity, body);
    _entity.createdBy = _author.userName;
    _entity.modifiredBy = _author.userName;
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    if (!body.displayOrder) {
      let getLength = await this.uow.TtldMau02cauRepo().getAll().count();
      _entity.displayOrder = getLength + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TtldMau02cauRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editNhucauTD02(
    idphieu: string,
    body: addNCLDM02TT01Dto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau02cau = await this.uow
      .TtldMau02cauRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(idphieu)
      .catch((error) => {
        throw error;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = parseDateOrDefault(body.ngaylap);
    try {
      await this.uow.TtldMau02cauRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteNhucauTD02(idphieu: string): Promise<any> {
    const _entity: TtldMau02cau = await this.uow
      .TtldMau02cauRepo()
      .getOne()
      .where((x) => x.idphieu)
      .equal(idphieu);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Phiếu không tồn tại trên hệ thống !',
          status: HttpStatus.NOT_FOUND,
          error: true,
          success: false,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TtldMau02cauRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
