import { parseDateOrDefault } from 'src/common/utils';
import * as fs from 'fs';
import * as path from 'path';
import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  ChapnoiDto,
  createGiaiquyetVieclamDto,
  createTuyendungDto,
  getChapnoi,
  getLichhen,
  getTuyendung,
  GiaiquyetVieclamDto,
  getHosoXKLDDto,
  LichhenDto,
  createHosoXKLDDto,
  getHosoDTNDto,
  createHosoDTNDto,
  getNhansuDto,
  createNhansuDto,
  editNhansuDto,
  MonthYearDto,
  DNDkySGDDto,
  GetThumoiDNthamgiaDto,
  addPhienGDDto,
  addDnDkyPGDDto,
  addDnDkySgduvDto,
  TblDKySgdDto,
  getND70Dto,
  createND70LDNNDto,
  createND70LDNNChitietDto,
  // addDnDkySgdDto,
} from 'src/common/dto/nghiepvu.dto';
import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { TblTuyenDung } from 'src/entity/sql/TblTuyenDung.entity';
import { TblChapNoi } from 'src/entity/sql/TblChapNoi.entity';
import { SearchDanhmucDto } from 'src/common/dto/danhMuc.dto';
import * as moment from 'moment';
import { StatusEnum } from 'src/common/enum/common.enum';
import { TblTuyenDungInvite } from 'src/entity/sql/TblTuyenDungInvite.entity';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { TblDmLichHen } from 'src/entity/sql/TblDmLichHen.entity';
import { TblVieclamUngVien } from 'src/entity/sql/TblVieclamUngVien.entity';
import { EncryptionService } from './encrypt.service';
import { TblDKyXkld } from 'src/entity/sql/TblDKyXkld.entity';
import { TblDKyDtn } from 'src/entity/sql/TblDKyDtn.entity';
import { TblDaidienNtd } from 'src/entity/sql/TblDaidienNtd.entity';
import { TblDmPhienGiaoDich } from 'src/entity/sql/TblDmPhienGiaoDich.entity';
import { TblDKySgd } from 'src/entity/sql/TblDKySgd.entity';
import { TblDKySgduv } from 'src/entity/sql/TblDKySgduv.entity';
import { TblTuyendungN70Dk } from 'src/entity/sql/TblTuyendungN70Dk.entity';
import { TblTuyenDungN70Change } from 'src/entity/sql/TblTuyenDungN70Change.entity';

@Injectable()
export class NghiepvuService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
    private readonly encryptionService: EncryptionService,
  ) {}

  async getHosoUvByIds(ids: any): Promise<any> {
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const query = await this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('h')
        .where('h.id IN (:...ids)', { ids })
        .leftJoinAndSelect('h.idDanToc', 'dt')
        .leftJoinAndSelect('h.uvDoituongchinhsach', 'cs')
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching HosoUv by IDs:', error);
      throw new Error('Failed to fetch HosoUv records.');
    }
  }

  async getTuyendungByIds(ids: any): Promise<any> {
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const query = await this.uow
        .TblTuyenDungRepo()
        .createQueryBuilder('h')
        .where('h.idTuyenDung IN (:...ids)', { ids })
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching Tuyendung by IDs:', error);
      throw new Error('Failed to fetch Tuyendung records.');
    }
  }

  async getHosoUvByMaphieu(idphieus: string[]): Promise<any> {
    try {
      if (!idphieus || idphieus.length === 0) {
        return [];
      }
      const query = await this.uow
        .TblM01Plind23Repo()
        .createQueryBuilder('h')
        .where('h.idphieu IN (:...idphieus)', { idphieus })
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching HosoUv by Maphieu:', error);
      throw new Error('Failed to fetch HosoUv records.');
    }
  }

  async getHosoDnByMaphieu(idphieus: string[]): Promise<any> {
    try {
      if (!idphieus || idphieus.length === 0) {
        return [];
      }
      const query = await this.uow
        .TbMau03PliRepo()
        .createQueryBuilder('h')
        .where('h.idphieu IN (:...idphieus)', { idphieus })
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching HosoUv by Maphieu:', error);
      throw new Error('Failed to fetch HosoUv records.');
    }
  }

  async getNTDByIds(ids: any[]): Promise<any> {
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const query = await this.uow
        .TblNhaTuyenDungRepo()
        .createQueryBuilder('h')
        .where('h.idDoanhNghiep IN (:...ids)', { ids })
        .getMany();
      return query;
    } catch (error) {
      console.error('Error fetching HosoNTD by IDs:', error);
      throw new Error('Failed to fetch HosoNTD records.');
    }
  }
  // tuyen dung
  async getTuyendung(model: getTuyendung): Promise<any> {
    const { duyet, status, search, limit, page, idDoanhNghiep, id, idUv } =
      model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblTuyenDungRepo()
        .createQueryBuilder('t')
        .leftJoinAndSelect('t.idDoanhNghiep', 'dn')
        .leftJoinAndSelect('t.tdNoilamviec', 'noilam')
        .leftJoinAndSelect('t.tdNganhnghe', 'nganh')
        .leftJoinAndSelect('t.tdYeuCauHocVan', 'hv')
        .leftJoinAndSelect('t.tdThoigianlamviec', 'tglv')
        .leftJoinAndSelect('t.idKinhnghiem', 'kn')
        .leftJoinAndSelect('t.idBacHoc', 'bachoc')
        .leftJoinAndSelect('t.idKynang', 'kynang')
        .leftJoinAndSelect('t.idHinhthucLv', 'htlv')
        .leftJoinAndSelect('t.tdYeuCauTinHoc', 'tinhoc')
        .leftJoinAndSelect('t.tdYeuCauNgoaiNgu', 'nn')
        .leftJoinAndSelect('t.tdYeuCauGioiTinh', 'gt')
        .orderBy('t.createdDate', 'DESC');

      if (duyet === 0) {
        query = query.andWhere('t.tdDuyet = :value', { value: false });
      } else if (duyet === 1) {
        query = query.andWhere('t.tdDuyet = :value', { value: true });
      }
      if (search && search.trim() !== '') {
        query = query.andWhere('dn.ntdTen LIKE :search', {
          search: `%${search}%`,
        });
      }
      if (idDoanhNghiep) {
        query = query
          .andWhere('dn.idDoanhNghiep = :idDn', {
            idDn: idDoanhNghiep,
          })
          .andWhere('t.tdSoluong > 0');
      }
      if (idUv) {
        const uv = await this.uow
          .TblHoSoUngVienRepo()
          .getById(idUv)
          .include((x) => x.uvnvNganhnghe);
        if (!uv) {
          return new HttpException('Ungvien Not found!', HttpStatus.NOT_FOUND);
        }
        const nganhNgheId = uv.uvnvNganhnghe?.nganhId;
        if (!nganhNgheId) {
          return new HttpException(
            'Not found Nganh nghe Ungvien !',
            HttpStatus.NOT_FOUND,
          );
        }
        query = query.andWhere('t.tdNganhnghe.nganhId = :idNN', {
          idNN: nganhNgheId,
        });
        const [noilamviec, nganhNghe, resMucluong, _data] = await Promise.all([
          this.uow.TbDmTinhRepo().getAll(),
          this.uow.TbDmNganhRepo().getAll(),
          this.uow.TbDmMucLuongRepo().getAll(),
          query.getMany(),
        ]);
        const uniqueIdDn = Array.from(
          new Set(_data.map((element) => element.idDoanhNghiep?.idDoanhNghiep)),
        );
        const resultDoanhNghiep =
          uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
        const mappedData = _data.map((element) => {
          const doanhnghiep = resultDoanhNghiep.find(
            (item) =>
              item.idDoanhNghiep === element.idDoanhNghiep.idDoanhNghiep,
          );
          const noilv = noilamviec.find(
            (item) => item.matinh === element.tdNoilamviec?.matinh,
          );
          const nganh = nganhNghe.find(
            (item) => item.nganhId === element.tdNganhnghe?.nganhId,
          );
          const ml = resMucluong.find(
            (item) => item.idMucLuong === element.idMucLuong,
          );
          // const ungvien = resUv.find((item) => item.id === element.iduv);
          return {
            ...element,
            idDoanhNghiep: element.idDoanhNghiep?.idDoanhNghiep,
            maHoso: doanhnghiep ? doanhnghiep.ntdMadn : null,
            nguoiLienhe: doanhnghiep ? doanhnghiep.ntdNguoilienhe : null,
            soDienthoai: doanhnghiep ? doanhnghiep.ntdDienthoai : null,
            diaChiDn: doanhnghiep ? doanhnghiep.ntdDiachichitiet : null,
            tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : null,
            tdNoilamviec: element.tdNoilamviec.tpId,
            noiLamviec: noilv ? noilv.tentinh : null,
            tdNganhnghe: element.tdNganhnghe.nganhId,
            tenNganhnghe: nganh ? nganh.nganhTen : null,
            mucLuong: ml ? ml.tenMucLuong : null,
            tdYeuCauHocVan: element.tdYeuCauHocVan?.hocvanId,
            tdThoigianlamviec: element.tdThoigianlamviec?.maThoigian,
            idKinhnghiem: element.idKinhnghiem?.id,
            idBacHoc: element.idBacHoc?.idBacHoc,
            idKynang: element.idKynang?.idkn,
            idHinhthucLv: element.idHinhthucLv?.id,
            tdYeuCauTinHoc: element.tdYeuCauTinHoc?.tdthId,
            tdYeuCauNgoaiNgu: element.tdYeuCauNgoaiNgu?.tdnnId,
            tdYeuCauGioiTinh: element.tdYeuCauGioiTinh?.idYcgt,
          };
        });
        return {
          data: mappedData,
          total: await query.getCount(),
          status: HttpStatus.OK,
          error: false,
          success: true,
        };
      }
      if (id) {
        let queryPhieu = await this.uow
          .TblMau01Tt11Repo()
          .getAll()
          .where((x) => x.idphieu)
          .equal(id);
        if (!queryPhieu || queryPhieu?.length === 0) {
          return new HttpException(
            ErrorConstant.NOT_FOUND,
            HttpStatus.NOT_FOUND,
          );
        }
        const ids = queryPhieu.map((x) => x.idTuyenDung);
        query = query.andWhere('t.idTuyenDung IN (:...ids)', { ids: ids });
      }
      if (status === 0) {
        query = query.andWhere(
          'CAST(t.ngayHetNhanHoSo AS DATE) < :currentDate AND t.isDenKhiTuyenXong = :isDenKhiTuyenXong',
          {
            currentDate: new Date().toISOString().slice(0, 10),
            isDenKhiTuyenXong: false,
          },
        );
      } else if (status === 1) {
        query = query.andWhere(
          '(CAST(t.ngayHetNhanHoSo AS DATE) >= :currentDate OR t.isDenKhiTuyenXong = :isDenKhiTuyenXong)',
          {
            currentDate: new Date().toISOString().slice(0, 10),
            isDenKhiTuyenXong: true,
          },
        );
      }
      const totalQuery = await query.getCount();
      query = query.skip(offset).take(limit || 100);
      const [noilamviec, nganhNghe, resMucluong, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        this.uow.TbDmNganhRepo().getAll(),
        this.uow.TbDmMucLuongRepo().getAll(),
        query.getMany(),
      ]);
      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep?.idDoanhNghiep)),
      );
      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
      const mappedData = _data.map((element) => {
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep.idDoanhNghiep,
        );
        const noilv = noilamviec.find(
          (item) => item.matinh === element.tdNoilamviec?.matinh,
        );
        const nganh = nganhNghe.find(
          (item) => item.nganhId === element.tdNganhnghe?.nganhId,
        );
        const ml = resMucluong.find(
          (item) => item.idMucLuong === element.idMucLuong,
        );
        // const ungvien = resUv.find((item) => item.id === element.iduv);
        return {
          ...element,
          idDoanhNghiep: element.idDoanhNghiep?.idDoanhNghiep,
          maHoso: doanhnghiep ? doanhnghiep.ntdMadn : null,
          nguoiLienhe: doanhnghiep ? doanhnghiep.ntdNguoilienhe : null,
          soDienthoai: doanhnghiep ? doanhnghiep.ntdDienthoai : null,
          diaChiDn: doanhnghiep ? doanhnghiep.ntdDiachichitiet : null,
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : null,
          tdNoilamviec: element.tdNoilamviec.tpId,
          noiLamviec: noilv ? noilv.tentinh : null,
          tdNganhnghe: element.tdNganhnghe?.nganhId || '',
          tenNganhnghe: nganh ? nganh.nganhTen : null,
          mucLuong: ml ? ml.tenMucLuong : null,
          tdYeuCauHocVan: element.tdYeuCauHocVan?.hocvanId,
          tdThoigianlamviec: element.tdThoigianlamviec?.maThoigian,
          idKinhnghiem: element.idKinhnghiem?.id,
          idBacHoc: element.idBacHoc?.idBacHoc,
          idKynang: element.idKynang?.idkn,
          idHinhthucLv: element.idHinhthucLv?.id,
          tdYeuCauTinHoc: element.tdYeuCauTinHoc?.tdthId,
          tdYeuCauNgoaiNgu: element.tdYeuCauNgoaiNgu?.tdnnId,
          tdYeuCauGioiTinh: element.tdYeuCauGioiTinh?.idYcgt,
        };
      });
      return {
        data: mappedData,
        limit,
        page,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching Tuyen dung:', error);
      throw new Error('Failed to fetch Tuyen dung records.');
    }
  }

  async createTuyendung(body: createTuyendungDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyenDung = new TblTuyenDung();
    Object.assign(_entity, body);
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    _entity.ngayHetNhanHoSo = parseDateOrDefault(body.ngayHetNhanHoSo);
    _entity.ngayNhanHoSo = parseDateOrDefault(body.ngayNhanHoSo);
    if (body.tdIdDoanhnghiep && body.tdIdDoanhnghiep !== '') {
      const Entity = await this.uow
        .TblNhaTuyenDungRepo()
        .getOne()
        .where((x) => x.idDoanhNghiep)
        .equal(body.tdIdDoanhnghiep);
      if (!Entity) {
        throw new HttpException(
          'Doanh Nghiệp không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idDoanhNghiep = Entity;
    }
    if (body.tdYeuCauHocVan || typeof body.tdYeuCauHocVan !== 'number') {
      const Entity = await this.uow
        .TbDmTDHocvanRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.tdYeuCauHocVan);
      if (!Entity) {
        throw new HttpException(
          'Trình độ học vấn không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauHocVan = Entity;
    }
    if (body.tdThoigianlamviec || typeof body.tdThoigianlamviec !== 'number') {
      const Entity = await this.uow
        .TbDmTGLamViecRepo()
        .getOne()
        .where((x) => x.maThoigian)
        .equal(body.tdThoigianlamviec);
      if (!Entity) {
        throw new HttpException(
          'Thoigianlamviec không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdThoigianlamviec = Entity;
    }
    if (body.idKinhnghiem && body.idKinhnghiem !== '') {
      const Entity = await this.uow
        .TbDmkinhnghiemRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idKinhnghiem);
      if (!Entity) {
        throw new HttpException(
          'idKinhnghiem không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idKinhnghiem = Entity;
    }
    if (body.idBacHoc && body.idBacHoc !== '') {
      const Entity = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getOne()
        .where((x) => x.idBacHoc)
        .equal(body.idBacHoc);
      if (!Entity) {
        throw new HttpException(
          'idBacHoc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idBacHoc = Entity;
    }
    if (body.idKynang && body.idKynang !== '') {
      const Entity = await this.uow
        .TbDmkynangRepo()
        .getOne()
        .where((x) => x.idkn)
        .equal(body.idKynang);
      if (!Entity) {
        throw new HttpException(
          'idKynang không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idKynang = Entity;
    }
    if (body.idHinhthucLv && body.idHinhthucLv !== '') {
      const Entity = await this.uow
        .TbDmHinhthucLamviecRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idHinhthucLv);
      if (!Entity) {
        throw new HttpException(
          'idHinhthucLv không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idHinhthucLv = Entity;
    }
    if (body.tdNoilamviec || typeof body.tdNoilamviec === 'number') {
      const Entity = await this.uow
        .TblDmTinhThanhRepo()
        .getOne()
        .where((x) => x.tpId)
        .equal(body.tdNoilamviec);
      if (!Entity) {
        throw new HttpException(
          'tdNoilamviec không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdNoilamviec = Entity;
    }
    if (body.tdYeuCauTinHoc && body.tdYeuCauTinHoc !== '') {
      const Entity = await this.uow
        .TbDmTDTinhocRepo()
        .getOne()
        .where((x) => x.tdthId)
        .equal(body.tdYeuCauTinHoc);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauTinHoc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauTinHoc = Entity;
    }
    if (body.tdNganhnghe || typeof body.tdNganhnghe === 'number') {
      const Entity = await this.uow
        .TbDmNganhRepo()
        .getOne()
        .where((x) => x.nganhId)
        .equal(body.tdNganhnghe);
      if (!Entity) {
        throw new HttpException(
          'tdNganhnghe không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdNganhnghe = Entity;
    }
    if (body.tdYeuCauNgoaiNgu && body.tdYeuCauNgoaiNgu !== '') {
      const Entity = await this.uow
        .TbDmTrinhDoNgoaiNguRepo()
        .getOne()
        .where((x) => x.tdnnId)
        .equal(body.tdYeuCauNgoaiNgu);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauNgoaiNgu không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauNgoaiNgu = Entity;
    }
    if (body.tdYeuCauGioiTinh || typeof body.tdYeuCauGioiTinh === 'number') {
      const Entity = await this.uow
        .TblDmYeuCauGioiTinhRepo()
        .getOne()
        .where((x) => x.idYcgt)
        .equal(body.tdYeuCauGioiTinh);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauGioiTinh không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauGioiTinh = Entity;
    }
    try {
      const res = await this.uow.TblTuyenDungRepo().create(_entity);
      return {
        data: res.idTuyenDung,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTuyendung(
    id: string,
    body: createTuyendungDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblTuyenDungRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Phiếu thông tin tuyển dụng không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngayHetNhanHoSo = parseDateOrDefault(body.ngayHetNhanHoSo);
    _entity.ngayNhanHoSo = parseDateOrDefault(body.ngayNhanHoSo);
    if (body.idDoanhNghiep) {
      const Entity = await this.uow
        .TblNhaTuyenDungRepo()
        .getOne()
        .where((x) => x.idDoanhNghiep)
        .equal(body.idDoanhNghiep);
      if (!Entity) {
        throw new HttpException(
          'Doanh Nghiệp không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idDoanhNghiep = Entity;
    }
    if (body.tdYeuCauHocVan) {
      const Entity = await this.uow
        .TbDmTDHocvanRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.tdYeuCauHocVan);
      if (!Entity) {
        throw new HttpException(
          'Trình độ học vấn không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauHocVan = Entity;
    }
    if (body.tdThoigianlamviec) {
      const Entity = await this.uow
        .TbDmTGLamViecRepo()
        .getOne()
        .where((x) => x.maThoigian)
        .equal(body.tdThoigianlamviec);
      if (!Entity) {
        throw new HttpException(
          'Thoigianlamviec không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdThoigianlamviec = Entity;
    }
    if (body.tdThoigianlamviec) {
      const Entity = await this.uow
        .TbDmTGLamViecRepo()
        .getOne()
        .where((x) => x.maThoigian)
        .equal(body.tdThoigianlamviec);
      if (!Entity) {
        throw new HttpException(
          'Thoigianlamviec không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdThoigianlamviec = Entity;
    }
    if (body.idKinhnghiem) {
      const Entity = await this.uow
        .TbDmkinhnghiemRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idKinhnghiem);
      if (!Entity) {
        throw new HttpException(
          'idKinhnghiem không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idKinhnghiem = Entity;
    }
    if (body.idBacHoc) {
      const Entity = await this.uow
        .TbDmBacHocDaotaoRepo()
        .getOne()
        .where((x) => x.idBacHoc)
        .equal(body.idBacHoc);
      if (!Entity) {
        throw new HttpException(
          'idBacHoc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idBacHoc = Entity;
    }
    if (body.idKynang) {
      const Entity = await this.uow
        .TbDmkynangRepo()
        .getOne()
        .where((x) => x.idkn)
        .equal(body.idKynang);
      if (!Entity) {
        throw new HttpException(
          'idKynang không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idKynang = Entity;
    }
    if (body.idHinhthucLv) {
      const Entity = await this.uow
        .TbDmHinhthucLamviecRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idHinhthucLv);
      if (!Entity) {
        throw new HttpException(
          'idHinhthucLv không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idHinhthucLv = Entity;
    }
    if (body.tdNoilamviec) {
      const Entity = await this.uow
        .TblDmTinhThanhRepo()
        .getOne()
        .where((x) => x.tpId)
        .equal(body.tdNoilamviec);
      if (!Entity) {
        throw new HttpException(
          'tdNoilamviec không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdNoilamviec = Entity;
    }
    if (body.tdYeuCauTinHoc) {
      const Entity = await this.uow
        .TbDmTDTinhocRepo()
        .getOne()
        .where((x) => x.tdthId)
        .equal(body.tdYeuCauTinHoc);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauTinHoc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauTinHoc = Entity;
    }
    if (body.tdNganhnghe) {
      const Entity = await this.uow
        .TbDmNganhRepo()
        .getOne()
        .where((x) => x.nganhId)
        .equal(body.tdNganhnghe);
      if (!Entity) {
        throw new HttpException(
          'tdNganhnghe không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdNganhnghe = Entity;
    }
    if (body.tdYeuCauNgoaiNgu) {
      const Entity = await this.uow
        .TbDmTrinhDoNgoaiNguRepo()
        .getOne()
        .where((x) => x.tdnnId)
        .equal(body.tdYeuCauNgoaiNgu);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauNgoaiNgu không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauNgoaiNgu = Entity;
    }
    if (body.tdYeuCauGioiTinh) {
      const Entity = await this.uow
        .TblDmYeuCauGioiTinhRepo()
        .getOne()
        .where((x) => x.idYcgt)
        .equal(body.tdYeuCauGioiTinh);
      if (!Entity) {
        throw new HttpException(
          'tdYeuCauGioiTinh không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.tdYeuCauGioiTinh = Entity;
    }
    try {
      const res = await this.uow.TblTuyenDungRepo().update(_entity);
      return {
        data: res.idTuyenDung,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteTuyendung(id: string): Promise<any> {
    const _entity = await this.uow
      .TblTuyenDungRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy Thông tin tuyển dụng !`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const res = await this.uow.TblTuyenDungRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // chapnoi
  async getChapnoi(model: getChapnoi): Promise<any> {
    const { status, limit, page, idTuyenDung, idDoanhNghiep, idUv } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow.TblChapNoiRepo().createQueryBuilder('t');
      if (status === 0) {
        query = query.where('t.idKetQua = :idKQ', { idKQ: 1 });
      } else if (status === 1) {
        query = query.where('t.idKetQua = :idKQ', { idKQ: 2 });
      }
      if (idTuyenDung) {
        query = query.where('t.idTuyenDung = :idTuyenDung', {
          idTuyenDung: idTuyenDung,
        });
      }
      if (idUv) {
        query = query.where('t.idUngVien = :idUv', {
          idUv: idUv,
        });
      }
      const totalQuery = await query.getCount();
      if (idDoanhNghiep) {
        query = query.where('t.idDoanhNghiep = :idDoanhNghiep', {
          idDoanhNghiep: idDoanhNghiep,
        });
      }
      query = query.skip(offset).take(limit || 100);
      const [kieuChapnoi, resKetqua, _data] = await Promise.all([
        this.uow.TblChapNoiKieuRepo().getAll(),
        this.uow.TblChapNoiKetQuaRepo().getAll(),
        query.orderBy('t.createdDate', 'DESC').getMany(),
      ]);
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.idUngVien)),
      );
      const resUv =
        uniqueIdUv.length > 0 ? await this.getHosoUvByIds(uniqueIdUv) : [];

      const uniqueIdTd = Array.from(
        new Set(_data.map((element) => element.idTuyenDung)),
      );
      const resTD =
        uniqueIdUv.length > 0 ? await this.getTuyendungByIds(uniqueIdTd) : [];

      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep)),
      );
      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
      const mappedData = _data.map((element) => {
        const kieuCn = kieuChapnoi.find(
          (item) => item.idKieuChapNoi === element.idKieuChapNoi,
        );
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep,
        );
        const ungvien = resUv.find((item) => item.id === element.idUngVien);
        const tuyendung = resTD.find(
          (item) => item.idTuyenDung === element.idTuyenDung,
        );
        const kq = resKetqua.find((item) => item.id === element.idKetQua);
        return {
          ...element,
          tenKieuChapNoi: kieuCn ? kieuCn.tenKieuChapNoi : '',
          tenUngvien: ungvien ? ungvien.uvHoten : '',
          sdtUngvien: ungvien ? ungvien.uvDienthoai : '',
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : '',
          tenTuyendung: tuyendung ? tuyendung.tdTieude : '',
          tenKetqua: kq ? kq.description : '',
        };
      });
      return {
        data: mappedData,
        limit,
        page,
        total: await query.getCount(),
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching Chap noi:', error);
      throw new Error('Failed to fetch Chap noi records.');
    }
  }

  async createChapnoi(body: ChapnoiDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblChapNoi = new TblChapNoi();
    const bodyNoId: any = body;
    delete bodyNoId.id;
    Object.assign(_entity, bodyNoId);
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    _entity.ngayMuonHs = moment(body.ngayMuonHs, 'DD-MM-YYYY').toDate();
    _entity.ngayTraHs = moment(body.ngayTraHs, 'DD-MM-YYYY').toDate();
    if (!bodyNoId.displayOrder) {
      let getLength = await this.uow
        .TblChapNoiRepo()
        .getAll()
        .orderBy((x) => x.displayOrder);
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = bodyNoId.displayOrder;
    }
    try {
      const res = await this.uow.TblChapNoiRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editChapnoi(id: number, body: ChapnoiDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow.TblChapNoiRepo().getById(id);
    if (!_entity) {
      throw new HttpException(
        'Phiếu chắp nối không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngayMuonHs = moment(body.ngayMuonHs, 'DD-MM-YYYY').toDate();
    _entity.ngayTraHs = moment(body.ngayTraHs, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblChapNoiRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteChapnoi(id: number): Promise<any> {
    const _entity = await this.uow.TblChapNoiRepo().getById(id);
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy Thông tin Chắp nối !`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const res = await this.uow.TblChapNoiRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async moiPhienGiaoDich(idpgd: number): Promise<any> {
    try {
      const getinviteNTD = this.uow
        .TblTuyenDungInviteRepo()
        .createQueryBuilder('t')
        .innerJoin('t.idPhienGd', 'pgd')
        // .innerJoin('t.idTuyendung', 'td')
        .innerJoin(
          'TblNhaTuyenDung',
          'ntd',
          'ntd.IdDoanhNghiep = t.IdDoanhNghiep',
        )
        .where('t.idPhienGd.id = :idpgd', { idpgd })
        .orderBy('t.createdDate', 'DESC');
      const _data = await getinviteNTD.getMany();
      const total = await getinviteNTD.getCount();
      const mapData = _data.map((item) => ({
        ...item,
        idPhienGd: item.idPhienGd?.id,
        tenPhienGd: item.idPhienGd?.pgdTen,
      }));
      return { data: mapData, total, success: true, error: false };
    } catch (error) {
      console.error('Error executing query:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createDanhsachMoiphienGd(): Promise<any> {
    try {
      await this.uow
        .TblTuyenDungInviteRepo()
        .createQueryBuilder('xx')
        .delete()
        .execute()
        .catch((e) => {
          throw e;
        });
      const rawData = await this.uow
        .TblTuyenDungRepo()
        .createQueryBuilder('td')
        .select([
          'td.IdTuyendung',
          'td.tdTieude',
          'td.IdDoanhNghiep',
          'ntd.ntd_ten as TenDN',
          'td.td_soluong - (td.SoLuongKhongDat + td.SoLuongChoKetQua) as soluong',
          'ntd.ntd_Email as Email',
          'CAST(0 AS bit) as Duyet',
          '0 as Status',
          'ROW_NUMBER() OVER (ORDER BY td.CreatedBy DESC) as DisplayOrder',
        ])
        .innerJoin(
          'TblNhaTuyenDung',
          'ntd',
          'ntd.IdDoanhNghiep = td.IdDoanhNghiep',
        )
        .where('td.td_soluong - (td.SoLuongKhongDat + td.SoLuongChoKetQua) > 0')
        .getRawMany();

      const lastItemPGD = await this.uow
        .TblDmPhienGiaoDichRepo()
        .createQueryBuilder('phienGiaoDich')
        .orderBy('phienGiaoDich.createdDate', 'DESC')
        .getOne();
      if (!lastItemPGD) {
        throw new Error('No Phien Giao Dich found.');
      }
      const inviteEntities = rawData.map((item) => {
        const invite = new TblTuyenDungInvite();
        invite.idDoanhNghiep = item.IdDoanhNghiep;
        invite.ngaygui = new Date();
        invite.ngaygui = lastItemPGD.pgdNgay;
        // invite.tieude = item.td_td_tieude;
        invite.noidung = `KÍNH MỜI: ${item.TenDN}`;
        invite.email = item.Email;
        invite.duyet = item.Duyet;
        invite.status = item.Status;
        invite.isThamgia = false;
        invite.displayOrder = item.DisplayOrder;
        invite.idPhienGd = lastItemPGD;
        // invite.idTuyendung = item.IdTuyendung;
        return invite;
      });
      const batchSize = 100;
      for (let i = 0; i < inviteEntities.length; i += batchSize) {
        const batch = inviteEntities.slice(i, i + batchSize);
        await this.uow.TblTuyenDungInviteRepo().create(batch);
      }
      return {
        statusCode: HttpStatus.OK,
        message: `insert ${inviteEntities?.length} rows successfully`,
        success: true,
        error: false,
      };
    } catch (error) {
      console.error('Error saving data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async ttSanGD(model: MonthYearDto): Promise<any> {
    const { month, year } = model;
    try {
      let query = this.uow.TblDmPhienGiaoDichRepo().createQueryBuilder('pgd');
      let totalQuery = await query.getCount();
      if (month) {
        query = query.where('MONTH(pgd.pgdNgay) =:month', {
          month: month,
        });
      }
      if (year) {
        query = query.where('YEAR(pgd.pgdNgay) =:year', {
          year: year,
        });
      }
      const _data = await query.orderBy('pgd.createdDate', 'DESC').getMany();
      return {
        data: _data,
        status: HttpStatus.OK,
        totalQuery,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching Phien Giao Dich:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createPGD(body: addPhienGDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmPhienGiaoDich = new TblDmPhienGiaoDich();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.pgdNgay = moment(body.pgdNgay, 'DD-MM-YYYY').toDate();
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblDmPhienGiaoDichRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    try {
      const res = await this.uow.TblDmPhienGiaoDichRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editPGD(id: number, body: addPhienGDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Phiên giao dịch không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.pgdNgay = moment(body.pgdNgay, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblDmPhienGiaoDichRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deletePGD(id: number): Promise<any> {
    const _entity = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Phiên giao dịch không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TblDmPhienGiaoDichRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async dnDkySGD(model: DNDkySGDDto): Promise<any> {
    const { idPgd, status } = model;
    try {
      let query = this.uow
        .TblDKySgdRepo()
        .createQueryBuilder('x')
        .leftJoinAndSelect('x.dksgddmPhiengiaodichlan', 'pgd')
        .leftJoinAndSelect('x.dksgddmHinhthucdoanhnghiep', 'dn');
      if (idPgd) {
        query.where('pgd.id = :idPgd', { idPgd });
      }
      if (status === 1) {
        query = query.andWhere('x.status = 0');
      } else if (status === 2) {
        query = query.andWhere('x.status  = 1');
      }
      const totalQuery = await query.getCount();
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const mapped = _data.map((item) => {
        return {
          ...item,
          dksgddmPhiengiaodichlan: item.dksgddmPhiengiaodichlan?.id,
          dksgddmPhiengiaodichlanTen: item.dksgddmPhiengiaodichlan?.pgdTen,
          dksgddmHinhthucdoanhnghiep:
            item.dksgddmHinhthucdoanhnghiep?.maHinhthuc,
          dksgddmHinhthucdoanhnghiepTen:
            item.dksgddmHinhthucdoanhnghiep?.tenHinhthuc,
        };
      });
      return {
        data: mapped,
        status: HttpStatus.OK,
        totalQuery,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async creatednDkySGD(body: TblDKySgdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDKySgd = new TblDKySgd();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.dksgdNgaydk = moment(body.dksgdNgaydk, 'DD-MM-YYYY').toDate();
    const trangthai = await this.uow
      .TblDmTrangThaiRepo()
      .getOne()
      .where((x) => x.idTrangThai)
      .equal(body.dksgdDuyet);
    _entity.dksgdDuyet = trangthai;
    const hinhthuc = await this.uow
      .TbDmHinhThucDoanhNghiepRepo()
      .getOne()
      .where((x) => x.maHinhthuc)
      .equal(body.dksgddmHinhthucdoanhnghiep);
    _entity.dksgddmHinhthucdoanhnghiep = hinhthuc;
    const pgd = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(body.dksgddmPhiengiaodichlan);
    _entity.dksgddmPhiengiaodichlan = pgd;
    if (body.tblDnPhongVans) {
      // const dnpv = await this.uow.TblNhaTuyenDungRepo()
      //   .createQueryBuilder('t')
      //   .where('t.idDoanhnghiep IN (:...idDoanhnghiep)', { idDoanhnghiep: body.tblDnPhongVans })
      //   .getMany();
      // const listdnpv = dnpv.map((item) => item.idDoanhNghiep);
      // _entity.tblDnPhongVans = listdnpv;
    }
    try {
      const res = await this.uow.TblDKySgdRepo().create(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDnDky(id: string, body: TblDKySgdDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblDKySgdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.dksgdNgaydk = moment(body.dksgdNgaydk, 'DD-MM-YYYY').toDate();
    const trangthai = await this.uow
      .TblDmTrangThaiRepo()
      .getOne()
      .where((x) => x.idTrangThai)
      .equal(body.dksgdDuyet);
    _entity.dksgdDuyet = trangthai;
    const hinhthuc = await this.uow
      .TbDmHinhThucDoanhNghiepRepo()
      .getOne()
      .where((x) => x.maHinhthuc)
      .equal(body.dksgddmHinhthucdoanhnghiep);
    _entity.dksgddmHinhthucdoanhnghiep = hinhthuc;
    const pgd = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(body.dksgddmPhiengiaodichlan);
    _entity.dksgddmPhiengiaodichlan = pgd;
    try {
      const res = await this.uow.TblDKySgdRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async deleteDnDky(id: string): Promise<any> {
    const _entity = await this.uow
      .TblDKySgdRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TblDKySgdRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getThumoiThamgiaPGD(model: GetThumoiDNthamgiaDto): Promise<any> {
    const { idPgd, page, limit, status } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblTuyenDungInviteRepo()
        .createQueryBuilder('t')
        .leftJoin('t.idPhienGd', 'pgd')
        .leftJoinAndSelect('t.idDoanhNghiep', 'dn');
      const totalQuery = await query.getCount();
      // .orderByDescending((x) => x.createdDate);
      if (idPgd) {
        query = query.where('pgd.id = :idPgd', { idPgd });
      }
      if (status === 1) {
        query = query.where('t.status = 0');
      } else if (status === 2) {
        query = query.where('t.status = 1 AND t.filemail IS NOT NULL');
      } else if (status === 3) {
        query = query.where('t.status = 2 AND t.filemail IS NOT NULL');
      }
      query = query.skip(offset).take(limit);
      const _data = await query.getMany();
      const mapped = _data.map((item) => ({
        ...item,
        tenNhatuyendung: item.idDoanhNghiep.ntdTen,
        idDoanhNghiep: item.idDoanhNghiep.idDoanhNghiep,
      }));
      return {
        data: mapped,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async creatednDkyPGD(body: addDnDkyPGDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyenDungInvite = new TblTuyenDungInvite();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.ngaygui = moment(body.ngaygui, 'DD-MM-YYYY').toDate();
    _entity.ngayPgd = moment(body.ngayPgd, 'DD-MM-YYYY').toDate();

    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblTuyenDungInviteRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    if (!body.idPhienGd) {
      const lastItemPGD = await this.uow
        .TblDmPhienGiaoDichRepo()
        .createQueryBuilder('phienGiaoDich')
        .orderBy('phienGiaoDich.createdDate', 'DESC')
        .getOne();
      _entity.idPhienGd = lastItemPGD;
    } else {
      const pgd = await this.uow
        .TblDmPhienGiaoDichRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idPhienGd);
      _entity.idPhienGd = pgd;
    }
    const dn = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(body.idDoanhnghiep);
    _entity.idDoanhNghiep = dn;
    try {
      const res = await this.uow.TblTuyenDungInviteRepo().create(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDnDkySGD(id: string, body: addDnDkyPGDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblTuyenDungInviteRepo()
      .getOne()
      .where((x) => x.idInvite)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    const pgd = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(body.idPhienGd);
    if (!pgd) {
      throw new HttpException(
        'Phiên giao dịch không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    _entity.idPhienGd = pgd;
    const dn = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(body.idDoanhnghiep);
    if (!dn) {
      throw new HttpException(
        'Doanh nghiệp không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    _entity.idDoanhNghiep = dn;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaygui = moment(body.ngaygui, 'DD-MM-YYYY').toDate();
    _entity.ngayPgd = moment(body.ngayPgd, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblTuyenDungInviteRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteDnDkySGD(id: number): Promise<any> {
    const _entity = await this.uow
      .TblTuyenDungInviteRepo()
      .getOne()
      .where((x) => x.idInvite)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TblTuyenDungInviteRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async UnvDkyPhien(model: GetThumoiDNthamgiaDto): Promise<any> {
    const { idPgd, page, limit, status, userId } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblDKySgduvRepo()
        .createQueryBuilder('t')
        .leftJoinAndSelect('t.idPhienGd2', 'pgd')
        .leftJoinAndSelect('t.idUngvien2', 'uv');
      const totalQuery = await query.getCount();
      if (idPgd) {
        query = query.where('pgd.id = :idPgd', { idPgd });
      }
      if (userId) {
        query = query.where('t.idUngvien = :userId', { userId });
      }
      if (status === 1) {
        query = query.where('t.status = 0');
      } else if (status === 2) {
        query = query.where('t.status = 1 AND t.filemail IS NOT NULL');
      } else if (status === 3) {
        query = query.where('t.status = 2 AND t.filemail IS NOT NULL');
      }
      query = query.skip(offset).take(limit);
      const _data = await query.getMany();
      return {
        data: _data,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createUVDkyPhien(body: addDnDkySgduvDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDKySgduv = new TblDKySgduv();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.ngaydk = moment(body.ngaydk, 'DD-MM-YYYY').toDate();
    _entity.ngayPgd = moment(body.ngayPgd, 'DD-MM-YYYY').toDate();
    const uv = await this.uow
      .TblHoSoUngVienRepo()
      .getOne()
      .where((x) => x.id)
      .equal(body.idUngvien);
    if (!uv) {
      throw new HttpException(
        'Ung vien không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    _entity.idUngvien2 = uv;
    const pgd = await this.uow
      .TblDmPhienGiaoDichRepo()
      .getOne()
      .where((x) => x.id)
      .equal(body.idPhienGd);
    if (!pgd) {
      throw new HttpException(
        'Phiên giao dịch không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    _entity.idPhienGd2 = pgd;
    try {
      const res = await this.uow.TblDKySgduvRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editUVDkyPhien(
    id: string,
    body: addDnDkySgduvDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblDKySgduvRepo()
      .getOne()
      .where((x) => x.idUngvien)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaydk = moment(body.ngaydk, 'DD-MM-YYYY').toDate();
    _entity.ngayPgd = moment(body.ngayPgd, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblDKySgduvRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteUVDkyPhien(id: string): Promise<any> {
    const _entity = await this.uow
      .TblDKySgduvRepo()
      .getOne()
      .where((x) => x.idUngvien)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Không tìm thấy dữ liệu!',
        HttpStatus.BAD_REQUEST,
      );
    }
    try {
      const res = await this.uow.TblDKySgduvRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async UnvDkyVitriVL(model: DNDkySGDDto): Promise<any> {
    const { idPgd, page, limit, status } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblUvDangkyVieclamRepo()
        .createQueryBuilder('t')
        .leftJoinAndSelect('t.idUv', 'uv')
        .leftJoinAndSelect('t.idDoanhNghiep', 'dn');
      const totalQuery = await query.getCount();
      if (idPgd) {
        query = query.where('t.idPgd = :idPgd', { idPgd });
      }
      // if (status === 1) {
      //   query = query.where('t.status = 0');
      // } else if (status === 2) {
      //   query = query.where('t.status = 1 AND t.filemail IS NOT NULL');
      // } else if (status === 3) {
      //   query = query.where('t.status = 2 AND t.filemail IS NOT NULL');
      // }
      query = query.skip(offset).take(limit);
      const _data = await query.getMany();
      return {
        data: _data,
        totalQuery,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async ttKQChapnoi(): Promise<any> {
    try {
      const _data = this.uow.TblChapNoiKetQuaRepo().getAll();
      return {
        data: await _data,
        status: HttpStatus.OK,
        error: false,
        success: true,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // lich hen
  async getLichhenUv(model: getLichhen): Promise<any> {
    const { limit, page, status, date } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblDmLichHenRepo()
        .createQueryBuilder('t')
        .innerJoin('t.idLoaiLich', 'loai')
        .where('loai.idLoaiLich = 1');
      const totalQuery = await query.getCount();
      if (status === 0) {
        query = query.andWhere('t.ngayHen < :newDate', { newDate: new Date() });
      } else if (status === 1) {
        query = query.andWhere('t.ngayHen > :newDate', { newDate: new Date() });
      }
      if (date) {
        const dateFormat = moment(date, 'DD-MM-YYYY').toDate();
        const startOfDay = new Date(dateFormat);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(startOfDay);
        endOfDay.setDate(endOfDay.getDate() + 1);
        query = query
          .andWhere('t.ngayHen >= :startOfDay', { startOfDay: startOfDay })
          .andWhere('t.ngayHen < :endOfDay', { endOfDay: endOfDay });
      }
      query = query.skip(offset).take(limit || 100);
      const [resKetqua, _data] = await Promise.all([
        this.uow.TblChapNoiKetQuaRepo().getAll(),
        query.orderBy('t.createdDate', 'DESC').getMany(),
      ]);
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.idUngVien)),
      );
      const resUv =
        uniqueIdUv.length > 0 ? await this.getHosoUvByIds(uniqueIdUv) : [];

      const uniqueIdTd = Array.from(
        new Set(_data.map((element) => element.idTuyenDung)),
      );
      const resTD =
        uniqueIdUv.length > 0 ? await this.getTuyendungByIds(uniqueIdTd) : [];

      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep)),
      );
      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
      const mappedData = _data.map((element) => {
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep,
        );
        const ungvien: TblHoSoUngVien = resUv.find(
          (item) => item.id === element.idUngVien,
        );
        const tuyendung = resTD.find(
          (item) => item.idTuyenDung === element.idTuyenDung,
        );
        const kq = resKetqua.find((item) => item.id === element.idKetQua);
        return {
          ...element,
          tenUngvien: ungvien ? ungvien.uvHoten : '',
          maSoUv: ungvien ? ungvien.maHoSo : '',
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : '',
          tenTuyendung: tuyendung ? tuyendung.tdTieude : '',
          tenKetqua: kq ? kq.description : '',
        };
      });
      return {
        data: mappedData,
        status: HttpStatus.OK,
        totalQuery,
        total: _data.length > 0 ? await query.getCount() : 0,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createLichhenUv(body: LichhenDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmLichHen = new TblDmLichHen();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    const body2: any = body;
    delete body2.idLichHen;
    Object.assign(_entity, body2);
    _entity.ngayHen = moment(body.ngayHen, 'DD-MM-YYYY').toDate();
    const loaiLichUv = await this.uow
      .TblDmLoaiLichHenRepo()
      .getOne()
      .where((x) => x.idLoaiLich)
      .equal(1);
    _entity.idLoaiLich = loaiLichUv;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblDmLichHenRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    try {
      const res = await this.uow.TblDmLichHenRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editLichhen(id: number, body: LichhenDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblDmLichHenRepo()
      .getOne()
      .where((x) => x.idLichHen)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Lịch hẹn không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngayHen = moment(body.ngayHen, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblDmLichHenRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteLichhen(id: number): Promise<any> {
    const _entity = await this.uow
      .TblDmLichHenRepo()
      .getOne()
      .where((x) => x.idLichHen)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy Lịch hẹn !`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const res = await this.uow.TblDmLichHenRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getLichhenDn(model: getLichhen): Promise<any> {
    const { limit, page, status, date } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblDmLichHenRepo()
        .createQueryBuilder('t')
        .innerJoin('t.idLoaiLich', 'loai')
        .where('loai.idLoaiLich = 2');
      const totalQuery = await query.getCount();
      if (status === 0) {
        query = query.andWhere('t.ngayHen < :newDate', { newDate: new Date() });
      } else if (status === 1) {
        query = query.andWhere('t.ngayHen > :newDate', { newDate: new Date() });
      }
      if (date) {
        const dateFormat = moment(date, 'DD-MM-YYYY').toDate();
        const startOfDay = new Date(dateFormat);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(startOfDay);
        endOfDay.setDate(endOfDay.getDate() + 1);
        query = query
          .andWhere('t.ngayHen >= :startOfDay', { startOfDay: startOfDay })
          .andWhere('t.ngayHen < :endOfDay', { endOfDay: endOfDay });
      }
      query = query.skip(offset).take(limit || 100);
      const [resKetqua, _data] = await Promise.all([
        this.uow.TblChapNoiKetQuaRepo().getAll(),
        query.orderBy('t.createdDate', 'DESC').getMany(),
      ]);
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.idUngVien)),
      );
      const resUv =
        uniqueIdUv.length > 0 ? await this.getHosoUvByIds(uniqueIdUv) : [];

      const uniqueIdTd = Array.from(
        new Set(_data.map((element) => element.idTuyenDung)),
      );
      const resTD =
        uniqueIdUv.length > 0 ? await this.getTuyendungByIds(uniqueIdTd) : [];

      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDoanhNghiep)),
      );
      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
      const mappedData = _data.map((element) => {
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDoanhNghiep,
        );
        const ungvien: TblHoSoUngVien = resUv.find(
          (item) => item.id === element.idUngVien,
        );
        const tuyendung = resTD.find(
          (item) => item.idTuyenDung === element.idTuyenDung,
        );
        const kq = resKetqua.find((item) => item.id === element.idKetQua);
        return {
          ...element,
          tenUngvien: ungvien ? ungvien.uvHoten : '',
          maSoUv: ungvien ? ungvien.maHoSo : '',
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : '',
          tenTuyendung: tuyendung ? tuyendung.tdTieude : '',
          tenKetqua: kq ? kq.description : '',
        };
      });
      return {
        data: mappedData,
        status: HttpStatus.OK,
        totalQuery,
        total: _data.length > 0 ? await query.getCount() : 0,
        error: false,
        success: true,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createLichhenDn(body: LichhenDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDmLichHen = new TblDmLichHen();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    const body2: any = body;
    delete body2.idLichHen;
    Object.assign(_entity, body2);
    _entity.ngayHen = moment(body2.ngayHen, 'DD-MM-YYYY').toDate();
    const loaiLichUv = await this.uow
      .TblDmLoaiLichHenRepo()
      .getOne()
      .where((x) => x.idLoaiLich)
      .equal(2);
    _entity.idLoaiLich = loaiLichUv;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblDmLichHenRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    try {
      const res = await this.uow.TblDmLichHenRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async duyetLichhenDn(ids: any): Promise<any> {
    if (typeof ids === 'string') {
      try {
        ids = JSON.parse(ids);
      } catch (error) {
        console.error('Failed to parse ids:', error);
        return [];
      }
    }
    try {
      if (!ids || ids.length === 0) {
        return [];
      }
      const _data = await this.uow
        .TblDmLichHenRepo()
        .createQueryBuilder('h')
        .where('h.idLichHen IN (:...ids)', { ids })
        .getMany();
      if (_data.length > 0) {
        for (const element of _data) {
          element.status = true;
        }
        await this.uow.TblDmLichHenRepo().update(_data);
      }
      return {
        message: `${
          _data.length > 0
            ? `Duyệt thành công ${_data.length} lịch hẹn !`
            : 'Không có dữ liệu được thay đổi, kiểm tra id !'
        }`,
        success: true,
        error: false,
      };
    } catch (error) {
      console.error('Error fetching idLichHen by IDs:', error);
      throw new Error('Failed to fetch idLichHen records.');
    }
  }

  async boDuyetLichhenDn(ids: number[]): Promise<any> {
    if (typeof ids === 'string') {
      try {
        ids = JSON.parse(ids);
      } catch (error) {
        console.error('Failed to parse ids:', error);
        return [];
      }
    }
    try {
      const _data = await this.uow
        .TblDmLichHenRepo()
        .createQueryBuilder('h')
        .where('h.idLichHen IN (:...ids)', { ids })
        .getMany();
      if (_data.length > 0) {
        for (const element of _data) {
          element.status = false;
        }
        await this.uow.TblDmLichHenRepo().update(_data);
      }
      return {
        message: `${
          _data.length > 0
            ? `Duyệt thành công ${_data.length} lịch hẹn !`
            : 'Không có dữ liệu được thay đổi, kiểm tra id !'
        }`,
        success: true,
        error: false,
      };
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getGiaiquyetVieclam(model: GiaiquyetVieclamDto): Promise<any> {
    const { denngay, limit, matinh, mahuyen, maxa, page, search, tungay } =
      model;
    const denngayDate = moment(denngay, 'DD-MM-YYYY').toDate();
    const tungayDate = moment(tungay, 'DD-MM-YYYY').toDate();
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblVieclamUngVienRepo()
        .createQueryBuilder('vl')
        .leftJoinAndSelect('vl.iduv', 'uv');
      let totalQuery = await query.getCount();
      if (search) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`hs.uvHoten LIKE N'%${formattedSearch}%'`);
      }
      if (tungay && denngay) {
        query = query.andWhere(
          'vl.ngaylap <= :denngay AND vl.ngaylap >= :tungay',
          { denngay: denngayDate, tungay: tungayDate },
        );
      }
      query = query.skip(offset).take(limit || 100);
      if (matinh && matinh !== '%') {
        query.andWhere('vl.idTinh = :Tinh', { Tinh: matinh });
      }
      if (mahuyen) {
        query.andWhere('vl.idhuyen = :Huyen', { Huyen: mahuyen });
      }
      if (maxa) {
        query.andWhere('vl.idxa = :Xa', { Xa: maxa });
      }

      const [resNhanvien, resNganhKinhte, _data] = await Promise.all([
        this.uow.TbtbDmnhanvienRepo().getAll(),
        this.uow.TbDmNNKinhteRepo().getAll(),
        query.orderBy('vl.createdDate', 'DESC').getMany(),
      ]);
      const uniqueIdDn = Array.from(
        new Set(_data.map((element) => element.idDn)),
      );
      const resultDoanhNghiep =
        uniqueIdDn.length > 0 ? await this.getNTDByIds(uniqueIdDn) : [];
      const uniqueIdUv = Array.from(
        new Set(_data.map((element) => element.iduv.id)),
      );
      const resUv =
        uniqueIdUv.length > 0 ? await this.getHosoUvByIds(uniqueIdUv) : [];
      const mappedData = _data.map((element) => {
        const nhanvien = resNhanvien.find(
          (item) => item.manv === element.idNguoiduyet,
        );
        const nkt = resNganhKinhte.find((item) => item.idNkt === element.idNkt);
        const doanhnghiep = resultDoanhNghiep.find(
          (item) => item.idDoanhNghiep === element.idDn,
        );
        const ungvien: TblHoSoUngVien = resUv.find(
          (item) => item.id === element.iduv.id,
        );
        return {
          ...element,
          tenNganhKinhte: nkt ? nkt.tenNganhKt : '',
          iduv: element.iduv ? element.iduv.id : '',
          tenUngVien: element.iduv ? element.iduv.uvHoten : '',
          doituongCs: ungvien.uvDoituongchinhsach
            ? ungvien.uvDoituongchinhsach.dtcsTen
            : '',
          ngaysinhUv: element.iduv ? element.iduv.uvNgaysinh : '',
          gioitinhUv: element.iduv ? element.iduv.uvGioitinh : '',
          ngaycapUv: element.iduv ? element.iduv.uvNgaycap : '',
          noicapUv: element.iduv ? element.iduv.uvNoicap : '',
          cmndUv: element.iduv ? element.iduv.uvSoCmnd : '',
          maHosoUv: element.iduv ? element.iduv.maHoSo : '',
          tenDoanhNghiep: doanhnghiep ? doanhnghiep.ntdTen : '',
          diachiDoanhNghiep: doanhnghiep ? doanhnghiep.ntdDiachichitiet : '',
          loaiHinhDn: doanhnghiep ? doanhnghiep.idLoaiHinhDoanhNghiep : '',
          tenNhanvien: nhanvien ? nhanvien.holot + nhanvien.ten : '',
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

  async deleteGiaiquyetvieclam(id: string): Promise<any> {
    const _entity = await this.uow
      .TblVieclamUngVienRepo()
      .getOne()
      .where((x) => x.idVl)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy phiếu GQVL !`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const res = await this.uow.TblVieclamUngVienRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createGiaiquyeVl(
    body: createGiaiquyetVieclamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblVieclamUngVien = new TblVieclamUngVien();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    delete body.idVl;
    Object.assign(_entity, body);
    const Uventity = await this.uow.TblHoSoUngVienRepo().getById(body.iduv);
    _entity.iduv = Uventity;
    _entity.ngaylap = moment(body.ngaylap, 'DD-MM-YYYY').toDate();
    _entity.ngaymatVl = moment(body.ngaymatVl, 'DD-MM-YYYY').toDate();
    if (_entity.status === false) {
      _entity.idNguoiduyet = '';
    }
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblVieclamUngVienRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    try {
      const res = await this.uow.TblVieclamUngVienRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editGiaiquyetvieclam(
    id: string,
    body: createGiaiquyetVieclamDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblVieclamUngVienRepo()
      .getOne()
      .where((x) => x.idVl)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        'Phiếu giải quyết việc làm không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaylap = moment(body.ngaylap, 'DD-MM-YYYY').toDate();
    _entity.ngaymatVl = moment(body.ngaymatVl, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblVieclamUngVienRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getHosoXKLD(model: getHosoXKLDDto): Promise<any> {
    const { limit, page, LDdavenuoc, dantoc, denngay, quocgia, tungay } = model;
    let offset = (page - 1) * limit || 0;
    const denngayDate = moment(denngay, 'DD-MM-YYYY').toDate();
    const tungayDate = moment(tungay, 'DD-MM-YYYY').toDate();
    try {
      let query = this.uow
        .TblDKyXkldRepo()
        .createQueryBuilder('xkld')
        .leftJoinAndSelect('xkld.dkxklddmQuocgia', 'qg')
        .leftJoinAndSelect('xkld.dkxkldGioitinh', 'gt')
        .leftJoinAndSelect('xkld.dkxkldHonnhan', 'hn')
        .leftJoinAndSelect('xkld.dkxklddmDoituongchinhsach', 'dtcs')
        .leftJoinAndSelect('xkld.dkxkldHochieu', 'hc')
        .leftJoinAndSelect('xkld.dkxklddmNgoaingudaotao', 'nn')
        .leftJoinAndSelect('xkld.dkxkldIdKqpv', 'ct')
        .leftJoinAndSelect('xkld.dkxkldDuyet', 'du')
        .leftJoinAndSelect('xkld.dkxkldIdTths', 'tv')
        .leftJoinAndSelect('xkld.dkxklddmTrinhdohocvan', 'hv')
        .leftJoinAndSelect('xkld.dkxkldKhanangtaichinh', 'tc');
      // .innerJoinAndSelect(
      //   'tblDmDanToc',
      //   'dt',
      //   'dt.tenDt = xkld.dkxkldDantoc',
      // );
      const totalQuery = await query.getCount();
      if (tungay && denngay) {
        query = query.andWhere(
          'CAST(xkld.dkxkldNgay AS DATE) BETWEEN :tungay AND :denngay',
          {
            tungay: tungayDate,
            denngay: denngayDate,
          },
        );
      }
      if (quocgia) {
        query = query.andWhere('xkld.dkxklddmQuocgia.maQuocGia = :quocgia', {
          quocgia,
        });
      }
      if (dantoc) {
        const idDt = await this.uow
          .TbDmDanTocRepo()
          .getOne()
          .where((x) => x.idDt)
          .equal(Number(dantoc));
        if (!idDt) {
          throw new HttpException('Dantoc_NOT_FOUND', HttpStatus.BAD_REQUEST);
        }
        const tenDt = idDt.tenDt;
        query = query.andWhere('xkld.dkxkldDantoc = :dantoc', {
          dantoc: tenDt,
        });
      }
      if (LDdavenuoc === 'false') {
        query = query.andWhere('xkld.venuoc = 0');
      } else if (LDdavenuoc === 'true') {
        query = query.andWhere('xkld.venuoc = 1');
      }
      const _data = await query
        .skip(offset)
        .take(limit || 100)
        .orderBy('xkld.createdDate', 'DESC')
        .getMany();
      const total = await query.getCount();
      const mappedData = _data.map((prev) => ({
        ...prev,
        dkxklddmQuocgia: prev.dkxklddmQuocgia?.maQuocGia,
        dkxklddmQuocgiaTen: prev.dkxklddmQuocgia?.tenQuocGia,
        dkxklddmQuocgiaTenVT: prev.dkxklddmQuocgia?.viettat,
        dkxkldGioitinh: prev.dkxkldGioitinh?.idGioiTinh,
        dkxkldHonnhan: prev.dkxkldHonnhan?.idTtHonNhan,
        dkxkldHonnhanTen: prev.dkxkldHonnhan?.ttHonNhan,
        dkxklddmDoituongchinhsach: prev.dkxklddmDoituongchinhsach?.dtcsId || 1,
        dkxklddmDoituongchinhsachTen:
          prev.dkxklddmDoituongchinhsach?.dtcsTen || 'Không',
        dkxkldHochieu: prev.dkxkldHochieu?.idTtHoChieu,
        dkxkldHochieuTen: prev.dkxkldHochieu?.ttHoChieu,
        dkxklddmNgoaingudaotao: prev.dkxklddmNgoaingudaotao?.maNgoaingudaotao,
        dkxklddmNgoaingudaotaoTen:
          prev.dkxklddmNgoaingudaotao?.tenNgoaingudaotao,
        dkxkldIdKqpv: prev.dkxkldIdKqpv?.idKqpv,
        dkxkldThamgiaChuongtrinhTen: prev.dkxkldIdKqpv?.ketQuaPhongVan,
        dkxkldDuyet: prev.dkxkldDuyet?.idTrangThai,
        dkxkldDuyetTen: prev.dkxkldDuyet?.tenTrangThai,
        dkxkldIdTths: prev.dkxkldIdTths?.idTths,
        dkxkldIdTthsTen: prev.dkxkldIdTths?.trangThaiHoSo,
        dkxklddmTrinhdohocvan: prev.dkxklddmTrinhdohocvan?.hocvanId,
        dkxklddmTrinhdohocvanTen: prev.dkxklddmTrinhdohocvan?.hocvanTen,
        dkxkldKhanangtaichinh: prev.dkxkldKhanangtaichinh?.idKnTaiChinh,
        dkxkldKhanangtaichinhten: prev.dkxkldKhanangtaichinh?.khaNangTaiChinh,
      }));
      return {
        data: mappedData,
        total,
        totalQuery,
        success: true,
        error: false,
      };
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createHosoXKLD(body: createHosoXKLDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDKyXkld = new TblDKyXkld();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    const body2: any = body;
    delete body2.id;
    Object.assign(_entity, body2);
    const QuocgiaEntity = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.maQuocGia)
      .equal(body.dkxklddmQuocgia);
    _entity.dkxklddmQuocgia = QuocgiaEntity;
    const trinhDoHocvanEntity = await this.uow
      .TbDmTDVanhoaRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(body.dkxklddmTrinhdohocvan);
    _entity.dkxklddmTrinhdohocvan = trinhDoHocvanEntity;

    const dkxkldGioitinhEntity = await this.uow
      .TblDmGioiTinhRepo()
      .getOne()
      .where((x) => x.idGioiTinh)
      .equal(body.dkxkldGioitinh);
    _entity.dkxkldGioitinh = dkxkldGioitinhEntity;
    const dkxkldKhanangtaichinhEntity = await this.uow
      .TblDmKhaNangTaiChinhRepo()
      .getOne()
      .where((x) => x.idKnTaiChinh)
      .equal(body.dkxkldKhanangtaichinh === true ? 1 : 0);
    _entity.dkxkldKhanangtaichinh = dkxkldKhanangtaichinhEntity;

    const dkxklddmNgoaingudaotaoEntity = await this.uow
      .DmNgoaiNguDaoTaoRepo()
      .getOne()
      .where((x) => x.maNgoaingudaotao)
      .equal(body.dkxklddmNgoaingudaotao);
    _entity.dkxklddmNgoaingudaotao = dkxklddmNgoaingudaotaoEntity;

    const dkxkldDuyetEntity = await this.uow
      .TblDmTrangThaiRepo()
      .getOne()
      .where((x) => x.idTrangThai)
      .equal(body.dkxkldDuyet === true ? 1 : 0);
    _entity.dkxkldDuyet = dkxkldDuyetEntity;

    const dkxkldHochieuEntity = await this.uow
      .TblDmTtHoChieuRepo()
      .getOne()
      .where((x) => x.idTtHoChieu)
      .equal(body.dkxkldHochieu === true ? 1 : 0);
    _entity.dkxkldHochieu = dkxkldHochieuEntity;

    const dkxkldHonnhanEntity = await this.uow
      .TblDmTtHonNhanRepo()
      .getOne()
      .where((x) => x.idTtHonNhan)
      .equal(body.dkxkldHonnhan === true ? 1 : 0);
    _entity.dkxkldHonnhan = dkxkldHonnhanEntity;

    const dkxkldIdTthsEntity = await this.uow
      .TblDmTtHoSoRepo()
      .getOne()
      .where((x) => x.idTths)
      .equal(body.dkxkldIdTths === true ? 1 : 0);
    _entity.dkxkldIdTths = dkxkldIdTthsEntity;

    const dkxkldIdKqpvEntity = await this.uow
      .TblDmTtkqpvRepo()
      .getOne()
      .where((x) => x.idKqpv)
      .equal(body.dkxkldIdKqpv === true ? 1 : 0);
    _entity.dkxkldIdKqpv = dkxkldIdKqpvEntity;

    const dkxklddmDoituongchinhsachEntity = await this.uow
      .TbDmDoituongRepo()
      .getOne()
      .where((x) => x.dtcsId)
      .equal(body.dkxklddmDoituongchinhsach);
    _entity.dkxklddmDoituongchinhsach = dkxklddmDoituongchinhsachEntity;
    _entity.ngayvenuoc = moment(body.ngayvenuoc, 'DD-MM-YYYY').toDate();
    _entity.ngayGioiThieu = moment(body.ngayGioiThieu, 'DD-MM-YYYY').toDate();
    _entity.ngayXuatCanh = moment(body.ngayXuatCanh, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgaycap = moment(body.dkxkldNgaycap, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgaysinh = moment(body.dkxkldNgaysinh, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgay = moment(body.dkxkldNgay, 'DD-MM-YYYY').toDate();
    _entity.createdDate = moment(body2.createdDate, 'DD-MM-YYYY').toDate();
    _entity.modifiredDate = moment(body2.modifiredDate, 'DD-MM-YYYY').toDate();
    const entityDantoc = await this.uow
      .TbDmDanTocRepo()
      .getOne()
      .where((x) => x.idDt)
      .equal(_entity.dkxkldDantoc);
    _entity.dkxkldDantoc = entityDantoc.tenDt;
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblDKyXkldRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    try {
      const res = await this.uow.TblDKyXkldRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editHosoXKLD(
    id: string,
    body: createHosoXKLDDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow.TblDKyXkldRepo().getById(id);
    if (!_entity) {
      throw new HttpException('Hồ sơ không tồn tại!', HttpStatus.BAD_REQUEST);
    }
    const body2: any = body;
    delete body2.id;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    Object.assign(_entity, body2);
    const QuocgiaEntity = await this.uow
      .TbDmQuocGiaRepo()
      .getOne()
      .where((x) => x.maQuocGia)
      .equal(body.dkxklddmQuocgia);
    _entity.dkxklddmQuocgia = QuocgiaEntity;
    const trinhDoHocvanEntity = await this.uow
      .TbDmTDVanhoaRepo()
      .getOne()
      .where((x) => x.hocvanId)
      .equal(body.dkxklddmTrinhdohocvan);
    _entity.dkxklddmTrinhdohocvan = trinhDoHocvanEntity;
    const dkxkldGioitinhEntity = await this.uow
      .TblDmGioiTinhRepo()
      .getOne()
      .where((x) => x.idGioiTinh)
      .equal(body.dkxkldGioitinh);
    _entity.dkxkldGioitinh = dkxkldGioitinhEntity;
    const dkxkldKhanangtaichinhEntity = await this.uow
      .TblDmKhaNangTaiChinhRepo()
      .getOne()
      .where((x) => x.idKnTaiChinh)
      .equal(body.dkxkldKhanangtaichinh === true ? 1 : 0);
    _entity.dkxkldKhanangtaichinh = dkxkldKhanangtaichinhEntity;
    const dkxklddmNgoaingudaotaoEntity = await this.uow
      .DmNgoaiNguDaoTaoRepo()
      .getOne()
      .where((x) => x.maNgoaingudaotao)
      .equal(body.dkxklddmNgoaingudaotao);
    _entity.dkxklddmNgoaingudaotao = dkxklddmNgoaingudaotaoEntity;
    const dkxkldDuyetEntity = await this.uow
      .TblDmTrangThaiRepo()
      .getOne()
      .where((x) => x.idTrangThai)
      .equal(body.dkxkldDuyet === true ? 1 : 0);
    _entity.dkxkldDuyet = dkxkldDuyetEntity;
    const dkxkldHochieuEntity = await this.uow
      .TblDmTtHoChieuRepo()
      .getOne()
      .where((x) => x.idTtHoChieu)
      .equal(body.dkxkldHochieu === true ? 1 : 0);
    _entity.dkxkldHochieu = dkxkldHochieuEntity;
    const dkxkldHonnhanEntity = await this.uow
      .TblDmTtHonNhanRepo()
      .getOne()
      .where((x) => x.idTtHonNhan)
      .equal(body.dkxkldHonnhan === true ? 1 : 0);
    _entity.dkxkldHonnhan = dkxkldHonnhanEntity;
    const dkxkldIdTthsEntity = await this.uow
      .TblDmTtHoSoRepo()
      .getOne()
      .where((x) => x.idTths)
      .equal(body.dkxkldIdTths === true ? 1 : 0);
    _entity.dkxkldIdTths = dkxkldIdTthsEntity;
    const dkxkldIdKqpvEntity = await this.uow
      .TblDmTtkqpvRepo()
      .getOne()
      .where((x) => x.idKqpv)
      .equal(body.dkxkldIdKqpv === true ? 1 : 0);
    _entity.dkxkldIdKqpv = dkxkldIdKqpvEntity;
    const dkxklddmDoituongchinhsachEntity = await this.uow
      .TbDmDoituongRepo()
      .getOne()
      .where((x) => x.dtcsId)
      .equal(body.dkxklddmDoituongchinhsach);
    _entity.dkxklddmDoituongchinhsach = dkxklddmDoituongchinhsachEntity;
    const entityDantoc = await this.uow
      .TbDmDanTocRepo()
      .getOne()
      .where((x) => x.idDt)
      .equal(_entity.dkxkldDantoc);
    _entity.dkxkldDantoc = entityDantoc.tenDt;
    _entity.ngayvenuoc = moment(body.ngayvenuoc, 'DD-MM-YYYY').toDate();
    _entity.ngayGioiThieu = moment(body.ngayGioiThieu, 'DD-MM-YYYY').toDate();
    _entity.ngayXuatCanh = moment(body.ngayXuatCanh, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgaycap = moment(body.dkxkldNgaycap, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgaysinh = moment(body.dkxkldNgaysinh, 'DD-MM-YYYY').toDate();
    _entity.dkxkldNgay = moment(body.dkxkldNgay, 'DD-MM-YYYY').toDate();
    _entity.createdDate = moment(body2.createdDate, 'DD-MM-YYYY').toDate();
    _entity.modifiredDate = moment(body2.modifiredDate, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TblDKyXkldRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteHosoXKLD(id: string): Promise<any> {
    const _entity: TblDKyXkld = await this.uow
      .TblDKyXkldRepo()
      .getById(id)
      .catch((err) => {
        throw new Error(err);
      });
    if (!_entity) {
      throw new HttpException(`Không tìm thấy Hồ sơ !`, HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TblDKyXkldRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getHosoDTN(model: getHosoDTNDto): Promise<any> {
    const { limit, page, denngay, tungay, nguonDky } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TbDKyDtnRepo()
        .createQueryBuilder('dtn')
        .leftJoinAndSelect('dtn.dkdtnGioitinh', 'gt')
        .leftJoinAndSelect('dtn.dkdtndmDoituongchinhsach', 'dtcs')
        .leftJoinAndSelect('dtn.dkdtndmTruong', 'tr')
        .leftJoinAndSelect('dtn.dkdtnDuyet', 'duyet')
        .leftJoinAndSelect('dtn.idTrangThaiTrungTuyen', 'tttt')
        .leftJoinAndSelect('dtn.dkdtndmTrinhdohocvanDtn', 'hv')
        .leftJoinAndSelect('dtn.dkdtndmNghedaotao', 'n1')
        .leftJoinAndSelect('dtn.dkdtndmNganhcaodang', 'n2')
        .leftJoinAndSelect('dtn.dkdtndmNganhtrungcap', 'n3');
      const totalQuery = await query.getCount();
      const tungayDate = moment(tungay, 'DD-MM-YYYY').toDate();
      const denngayDate = moment(denngay, 'DD-MM-YYYY').toDate();
      if (tungay) {
        query = query.where('dtn.dkdtnNgay >= :tungay', { tungay: tungayDate });
      }
      if (denngay) {
        query = query.andWhere('dtn.dkdtnNgay <= :denngay', {
          denngay: denngayDate,
        });
      }
      if (nguonDky) {
        query = query.andWhere('xkld.dkStatus = :nguonDky', {
          nguonDky,
        });
      }
      const [dantoc, trangthaidk, tongiao, lopnganhan, _data] =
        await Promise.all([
          this.uow.TbDmDanTocRepo().getAll(),
          this.uow.TblTrangthaiDangkyRepo().getAll(),
          this.uow.TbDmTongiaoRepo().getAll(),
          this.uow
            .TbDmNDaotaoNgheRepo()
            .getAll()
            .where((x) => x.bachoc)
            .equal('NH'),
          query
            .skip(offset)
            .take(limit || 100)
            .orderBy('dtn.createdDate', 'DESC')
            .getMany(),
        ]);
      const total = await query.getCount();
      const mappedData = _data.map((element) => {
        const dt = dantoc.find((item) => item.tenDt === element.dkdtnDantoc);
        const tt = trangthaidk.find(
          (item) => item.dkStatus === element.dkStatus,
        );
        const tg = tongiao.find((item) => item.tenTg === element.dkdtnTongiao);
        const lopNH = lopnganhan.find(
          (item) => item.id === element.dkdtndmNghenganhan,
        );
        return {
          ...element,
          dkdtnGioitinh: element.dkdtnGioitinh
            ? element.dkdtnGioitinh.idGioiTinh
            : null,
          dkdtnGioitinhTen: element.dkdtnGioitinh
            ? element.dkdtnGioitinh.tenGioiTinh
            : null,
          dkdtndmDoituongchinhsach: element.dkdtndmDoituongchinhsach
            ? element.dkdtndmDoituongchinhsach.dtcsId
            : null,
          dkdtndmDoituongchinhsachTen: element.dkdtndmDoituongchinhsach
            ? element.dkdtndmDoituongchinhsach.dtcsTen
            : null,
          dkdtndmTruong: element.dkdtndmTruong
            ? element.dkdtndmTruong.id
            : null,
          dkdtndmTruongTen: element.dkdtndmTruong
            ? element.dkdtndmTruong.tencoso
            : null,
          dkdtnDuyet: element.dkdtnDuyet
            ? element.dkdtnDuyet.idTrangThai
            : null,
          dkdtnDuyetTen: element.dkdtnDuyet
            ? element.dkdtnDuyet.tenTrangThai
            : null,
          idTrangThaiTrungTuyen: element.idTrangThaiTrungTuyen
            ? element.idTrangThaiTrungTuyen.id
            : null,
          idTrangThaiTrungTuyenTen: element.idTrangThaiTrungTuyen
            ? element.idTrangThaiTrungTuyen.trangThaiTrungTuyen
            : null,
          dkdtndmTrinhdohocvanDtn: element.dkdtndmTrinhdohocvanDtn
            ? element.dkdtndmTrinhdohocvanDtn.hocvanId
            : null,
          dkdtndmTrinhdohocvanDtnTen: element.dkdtndmTrinhdohocvanDtn
            ? element.dkdtndmTrinhdohocvanDtn.hocvanTen
            : null,
          dkdtndmNghedaotao: element.dkdtndmNghedaotao
            ? element.dkdtndmNghedaotao.id
            : null,
          dkdtndmNghedaotaoTen: element.dkdtndmNghedaotao
            ? element.dkdtndmNghedaotao.nnTen
            : null,
          dkdtndmNganhcaodang: element.dkdtndmNganhcaodang
            ? element.dkdtndmNganhcaodang.id
            : null,
          dkdtndmNganhcaodangTen: element.dkdtndmNganhcaodang
            ? element.dkdtndmNganhcaodang.nnTen
            : null,
          dkdtndmNganhtrungcap: element.dkdtndmNganhtrungcap
            ? element.dkdtndmNganhtrungcap.id
            : null,
          dkdtndmNganhtrungcapTen: element.dkdtndmNganhtrungcap
            ? element.dkdtndmNganhtrungcap.nnTen
            : null,
          dkdtnDantoc: dt ? dt.idDt : null,
          dkStatusTen: tt ? tt.dkName : null,
          dkdtnTongiao: tg ? tg.idTg : null,
          dkdtndmNghenganhanTen: lopNH ? lopNH.nnTen : null,
        };
      });
      return {
        data: mappedData,
        total,
        totalQuery,
        success: true,
        error: false,
      };
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createHosoDTN(body: createHosoDTNDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDKyDtn = new TblDKyDtn();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.dkdtnNgay = parseDateOrDefault(body.dkdtnNgay);
    _entity.dkdtnNgaysinh = parseDateOrDefault(body.dkdtnNgaysinh);
    if (body.dkdtndmDoituongchinhsach) {
      const dkdtndmDoituongchinhsachEntity = await this.uow
        .TbDmDoituongRepo()
        .getOne()
        .where((x) => x.dtcsId)
        .equal(body.dkdtndmDoituongchinhsach);
      _entity.dkdtndmDoituongchinhsach = dkdtndmDoituongchinhsachEntity;
    }

    if (body.dkdtnDantoc) {
      const dantocEntity = await this.uow
        .TbDmDanTocRepo()
        .getOne()
        .where((x) => x.idDt)
        .equal(body.dkdtnDantoc);
      if (!dantocEntity) {
        return new HttpException(
          'Không tìm thấy dân tộc',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnDantoc = dantocEntity.tenDt;
    }

    if (body.dkdtnTongiao) {
      const tongiaoE = await this.uow
        .TbDmTongiaoRepo()
        .getOne()
        .where((x) => x.idTg)
        .equal(body.dkdtnTongiao);
      if (!tongiaoE) {
        return new HttpException(
          'Không tìm thấy tôn giáo',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnTongiao = tongiaoE?.tenTg;
    }

    if (body.dkdtndmTruong) {
      const dkdtndmTruongEntity = await this.uow
        .TblDmNoiDaotaoRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmTruong);
      if (!dkdtndmTruongEntity) {
        return new HttpException(
          'Không tìm thấy trường',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmTruong = dkdtndmTruongEntity;
    }

    if (body.dkdtnGioitinh) {
      const dkdtnGioitinhEntity = await this.uow
        .TblDmGioiTinhRepo()
        .getOne()
        .where((x) => x.idGioiTinh)
        .equal(body.dkdtnGioitinh);
      if (!dkdtnGioitinhEntity) {
        return new HttpException(
          'Không tìm thấy giới tính',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnGioitinh = dkdtnGioitinhEntity;
    }

    if (body.dkdtnDuyet) {
      const dkdtnDuyetEntity = await this.uow
        .TblDmTrangThaiRepo()
        .getOne()
        .where((x) => x.idTrangThai)
        .equal(body.dkdtnDuyet);
      if (!dkdtnDuyetEntity) {
        return new HttpException(
          'Không tìm thấy trạng thái duyệt',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnDuyet = dkdtnDuyetEntity;
    }

    if (body.idTrangThaiTrungTuyen) {
      const idTrangThaiTrungTuyenEntity = await this.uow
        .TblDmTrangThaiTrungTuyenRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idTrangThaiTrungTuyen === true ? 1 : 0);
      if (!idTrangThaiTrungTuyenEntity) {
        return new HttpException(
          'Không tìm thấy trạng thái trúng tuyển',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idTrangThaiTrungTuyen = idTrangThaiTrungTuyenEntity;
    }

    if (body.dkdtndmTrinhdohocvanDtn) {
      const dkdtndmTrinhdohocvanDtnEntity = await this.uow
        .TbDmTDVanhoaRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.dkdtndmTrinhdohocvanDtn);
      if (!dkdtndmTrinhdohocvanDtnEntity) {
        return new HttpException(
          'Không tìm thấy trình độ học vấn',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmTrinhdohocvanDtn = dkdtndmTrinhdohocvanDtnEntity;
    }

    if (body.dkdtndmNghedaotao) {
      const dkdtndmNghedaotaoEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNghedaotao);
      if (!dkdtndmNghedaotaoEntity) {
        return new HttpException(
          'Không tìm thấy nghề đào tạo',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNghedaotao = dkdtndmNghedaotaoEntity;
    }

    if (body.dkdtndmNganhcaodang) {
      const dkdtndmNganhcaodangEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNganhcaodang);
      if (!dkdtndmNganhcaodangEntity) {
        return new HttpException(
          'Không tìm thấy nghề cao đẳng',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNganhcaodang = dkdtndmNganhcaodangEntity;
    }

    if (body.dkdtndmNganhtrungcap) {
      const dkdtndmNganhtrungcapEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNganhtrungcap);
      if (!dkdtndmNganhtrungcapEntity) {
        return new HttpException(
          'Không tìm thấy nghề trung cấp',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNganhtrungcap = dkdtndmNganhtrungcapEntity;
    }
    _entity.dkdtnNgaysinh = moment(body.dkdtnNgaysinh, 'DD-MM-YYYY').toDate();
    _entity.dkdtnNgay = moment(body.dkdtnNgay, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TbDKyDtnRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editHosoDTN(id: string, body: createHosoDTNDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDKyDtn = await this.uow.TbDKyDtnRepo().getById(id);
    if (!_entity) {
      throw new HttpException('Hồ sơ không tồn tại!', HttpStatus.BAD_REQUEST);
    }
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    // delete _entity.id;
    if (body.dkdtndmDoituongchinhsach) {
      const dkdtndmDoituongchinhsachEntity = await this.uow
        .TbDmDoituongRepo()
        .getOne()
        .where((x) => x.dtcsId)
        .equal(body.dkdtndmDoituongchinhsach);
      _entity.dkdtndmDoituongchinhsach = dkdtndmDoituongchinhsachEntity;
    }

    if (body.dkdtnDantoc) {
      const dantocEntity = await this.uow
        .TbDmDanTocRepo()
        .getOne()
        .where((x) => x.idDt)
        .equal(body.dkdtnDantoc);
      if (!dantocEntity) {
        return new HttpException(
          'Không tìm thấy dân tộc',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnDantoc = dantocEntity.tenDt;
    }

    if (body.dkdtnTongiao) {
      const tongiaoE = await this.uow
        .TbDmTongiaoRepo()
        .getOne()
        .where((x) => x.idTg)
        .equal(body.dkdtnTongiao);
      if (!tongiaoE) {
        return new HttpException(
          'Không tìm thấy tôn giáo',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnTongiao = tongiaoE?.tenTg;
    }

    if (body.dkdtndmTruong) {
      const dkdtndmTruongEntity = await this.uow
        .TblDmNoiDaotaoRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmTruong);
      if (!dkdtndmTruongEntity) {
        return new HttpException(
          'Không tìm thấy trường',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmTruong = dkdtndmTruongEntity;
    }

    if (body.dkdtnGioitinh) {
      const dkdtnGioitinhEntity = await this.uow
        .TblDmGioiTinhRepo()
        .getOne()
        .where((x) => x.idGioiTinh)
        .equal(body.dkdtnGioitinh);
      if (!dkdtnGioitinhEntity) {
        return new HttpException(
          'Không tìm thấy giới tính',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnGioitinh = dkdtnGioitinhEntity;
    }

    if (body.dkdtnDuyet) {
      const dkdtnDuyetEntity = await this.uow
        .TblDmTrangThaiRepo()
        .getOne()
        .where((x) => x.idTrangThai)
        .equal(body.dkdtnDuyet);
      if (!dkdtnDuyetEntity) {
        return new HttpException(
          'Không tìm thấy trạng thái duyệt',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtnDuyet = dkdtnDuyetEntity;
    }

    if (body.idTrangThaiTrungTuyen) {
      const idTrangThaiTrungTuyenEntity = await this.uow
        .TblDmTrangThaiTrungTuyenRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.idTrangThaiTrungTuyen === true ? 1 : 0);
      if (!idTrangThaiTrungTuyenEntity) {
        return new HttpException(
          'Không tìm thấy trạng thái trúng tuyển',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idTrangThaiTrungTuyen = idTrangThaiTrungTuyenEntity;
    }

    if (body.dkdtndmTrinhdohocvanDtn) {
      const dkdtndmTrinhdohocvanDtnEntity = await this.uow
        .TbDmTDVanhoaRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.dkdtndmTrinhdohocvanDtn);
      if (!dkdtndmTrinhdohocvanDtnEntity) {
        return new HttpException(
          'Không tìm thấy trình độ học vấn',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmTrinhdohocvanDtn = dkdtndmTrinhdohocvanDtnEntity;
    }

    if (body.dkdtndmNghedaotao) {
      const dkdtndmNghedaotaoEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNghedaotao);
      if (!dkdtndmNghedaotaoEntity) {
        return new HttpException(
          'Không tìm thấy nghề đào tạo',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNghedaotao = dkdtndmNghedaotaoEntity;
    }

    if (body.dkdtndmNganhcaodang) {
      const dkdtndmNganhcaodangEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNganhcaodang);
      if (!dkdtndmNganhcaodangEntity) {
        return new HttpException(
          'Không tìm thấy nghề cao đẳng',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNganhcaodang = dkdtndmNganhcaodangEntity;
    }

    if (body.dkdtndmNganhtrungcap) {
      const dkdtndmNganhtrungcapEntity = await this.uow
        .TbDmNDaotaoNgheRepo()
        .getOne()
        .where((x) => x.id)
        .equal(body.dkdtndmNganhtrungcap);
      if (!dkdtndmNganhtrungcapEntity) {
        return new HttpException(
          'Không tìm thấy nghề trung cấp',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.dkdtndmNganhtrungcap = dkdtndmNganhtrungcapEntity;
    }
    _entity.dkdtnNgaysinh = moment(body.dkdtnNgaysinh, 'DD-MM-YYYY').toDate();
    _entity.dkdtnNgay = moment(body.dkdtnNgay, 'DD-MM-YYYY').toDate();
    try {
      const res = await this.uow.TbDKyDtnRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteHosoDTN(id: string): Promise<any> {
    const _entity: TblDKyDtn = await this.uow
      .TbDKyDtnRepo()
      .getById(id)
      .catch((err) => {
        throw new Error(err);
      });
    if (!_entity) {
      throw new HttpException(`Không tìm thấy Hồ sơ !`, HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TbDKyDtnRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getNhansu(model: getNhansuDto): Promise<any> {
    const { search, idDoanhNghiep } = model;
    try {
      let query = this.uow.TblDaidienNtdRepo().createQueryBuilder('x');

      const totalQuery = await query.getCount();
      query = query.where('x.idDoanhNghiep = :idDoanhNghiep', {
        idDoanhNghiep,
      });
      if (search) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.hoten LIKE N'%${formattedSearch}%'`);
      }
      const [chucdanh, _data] = await Promise.all([
        this.uow.TbDmChucDanhRepo().getAll(),
        query.getMany(),
      ]);
      const total = await query.getCount();
      const mappedData = _data.map((element) => {
        const chucDanh = chucdanh.find(
          (item) => item.maChucDanh === element.idchucvu,
        );
        return {
          ...element,
          tenChucvu: chucDanh ? chucDanh.tenChucDanh : null,
        };
      });
      return {
        data: mappedData,
        total,
        totalQuery,
        success: true,
        error: false,
      };
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createNhansu(body: createNhansuDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblDaidienNtd = new TblDaidienNtd();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    const findNtd = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(body.idDoanhNghiep);
    if (!findNtd) {
      throw new HttpException(
        'Không tìm thấy Nhà tuyển dụng',
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.idDoanhNghiep = findNtd;
    try {
      const res = await this.uow.TblDaidienNtdRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editNhansu(id: string, body: editNhansuDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TblDaidienNtdRepo()
      .getOne()
      .where((x) => x.idLienhe)
      .equal(id);
    if (!_entity) {
      throw new HttpException('Nhân sự không tồn tại!', HttpStatus.BAD_REQUEST);
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    try {
      const res = await this.uow.TblDaidienNtdRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteNhansu(id: string): Promise<any> {
    const _entity = await this.uow
      .TblDaidienNtdRepo()
      .getOne()
      .where((x) => x.idLienhe)
      .equal(id);
    if (!_entity) {
      throw new HttpException(`Không tìm thấy Nhân sự !`, HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TblDaidienNtdRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getND70LDNNXkld(): Promise<any> {
    const _entity = await this.uow.TblTuyenDungXkldRepo().getAll();
    return {
      data: _entity,
      status: HttpStatus.OK,
      error: false,
      success: true,
      message: 'Lấy danh sách thành công !',
    };
  }

  async getND70LDNNChange(id: string): Promise<any> {
    try {
      const _entity = await this.uow
        .TblTuyenDungN70ChangeRepo()
        .getAll()
        .where((x) => x.idTuyenDung2.idTuyenDung)
        .equal(id)
        .catch((err) => {
          throw err;
        });
      return {
        data: _entity,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Lấy danh sách thành công !',
      };
    } catch (error) {
      throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createND70LDNNChitiet(
    body: createND70LDNNChitietDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyenDungN70Change = new TblTuyenDungN70Change();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblTuyenDungN70ChangeRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    const td = await this.uow
      .TblTuyendungN70DkRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(body.idTuyenDung);
    _entity.idTuyenDung2 = td;
    try {
      const res = await this.uow.TblTuyenDungN70ChangeRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editND70LDNNChitiet(
    id: string,
    body: createND70LDNNChitietDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyenDungN70Change = await this.uow
      .TblTuyenDungN70ChangeRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException('Không tìm thấy dữ liệu', HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    // if (body.idDoanhNghiep !== _entity.idDoanhNghiep?.idDoanhNghiep) {
    //   const dn = await this.uow
    //     .TblNhaTuyenDungRepo()
    //     .getOne()
    //     .where((x) => x.idDoanhNghiep)
    //     .equal(body.idDoanhNghiep);
    //   _entity.idDoanhNghiep = dn;
    // }
    Object.assign(_entity, body);
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblTuyenDungN70ChangeRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    const td = await this.uow
      .TblTuyendungN70DkRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(body.idTuyenDung);
    if (!td) {
      throw new HttpException(
        'Không tìm thấy Tuyển dụng',
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.idTuyenDung2 = td;
    try {
      const res = await this.uow.TblTuyenDungN70ChangeRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteND70LDNNChitiet(id: string): Promise<any> {
    const _entity: TblTuyenDungN70Change = await this.uow
      .TblTuyenDungN70ChangeRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException('Không tìm thấy dữ liệu', HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TblTuyenDungN70ChangeRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getND70LDNN(model: getND70Dto): Promise<any> {
    const { limit, page, tungay, denngay, duyet, ttketqua } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblTuyendungN70DkRepo()
        .createQueryBuilder('t')
        .leftJoinAndSelect('t.idDoanhNghiep', 'dn');
      if (tungay && denngay) {
        // Lọc theo khoảng ngày (CreatedDate bỏ phần giờ)
        const denngayDate = moment(denngay, 'DD-MM-YYYY').toDate();
        const tungayDate = moment(tungay, 'DD-MM-YYYY').toDate();
        query = query.andWhere(
          'CAST(t.createdDate AS DATE) BETWEEN :tungay AND :denngay',
          {
            tungay: tungayDate,
            denngay: denngayDate,
          },
        );
      }
      // Áp dụng logic tương đương Stored Procedure
      if (ttketqua < 2) {
        query = query.andWhere('t.isTraKetqua = 0');
      } else if (ttketqua == 2) {
        query = query.andWhere('t.isTraKetqua = 1');
      }
      if (duyet === 1) {
        query = query.andWhere('t.duyet = 0');
      } else if (duyet === 2) {
        query = query.andWhere('t.duyet = 1');
      }
      const totalQuery = await query.getCount();
      const _data = await query
        .orderBy('t.createdDate', 'DESC')
        .skip(offset)
        .take(limit)
        .getMany();
      const mapped = _data.map((data) => ({
        ...data,
        idDoanhNghiep: data.idDoanhNghiep.idDoanhNghiep || '',
        tenDoanhNghiep: data.idDoanhNghiep.ntdTen,
      }));
      return {
        data: mapped,
        totalQuery,
        limit,
        page,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Lấy danh sách thành công !',
      };
    } catch (error) {
      throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createND70LDNN(body: createND70LDNNDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyendungN70Dk = new TblTuyendungN70Dk();
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    Object.assign(_entity, body);
    _entity.ngayvanban = moment(body.ngayvanban, 'DD-MM-YYYY').toDate();
    _entity.ngayhenkq = moment(body.ngayhenkq, 'DD-MM-YYYY').toDate();
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblTuyendungN70DkRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    const dn = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(body.idDoanhNghiep);
    _entity.idDoanhNghiep = dn;
    try {
      const res = await this.uow.TblTuyendungN70DkRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editND70LDNN(
    id: string,
    body: createND70LDNNDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblTuyendungN70Dk = await this.uow
      .TblTuyendungN70DkRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException('Không tìm thấy dữ liệu', HttpStatus.NOT_FOUND);
    }
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    // if (body.idDoanhNghiep !== _entity.idDoanhNghiep?.idDoanhNghiep) {
    //   const dn = await this.uow
    //     .TblNhaTuyenDungRepo()
    //     .getOne()
    //     .where((x) => x.idDoanhNghiep)
    //     .equal(body.idDoanhNghiep);
    //   _entity.idDoanhNghiep = dn;
    // }
    Object.assign(_entity, body);
    _entity.ngayvanban = moment(body.ngayvanban, 'DD-MM-YYYY').toDate();
    _entity.ngayhenkq = moment(body.ngayhenkq, 'DD-MM-YYYY').toDate();
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblTuyendungN70DkRepo()
        .getAll()
        .orderBy((x) => x.displayOrder)
        .catch((err) => {
          throw new Error(err);
        });
      let largestValue = getLength?.reduce(
        (max, e) => Math.max(max, e.displayOrder),
        0,
      );
      _entity.displayOrder = largestValue + 1;
    } else {
      _entity.displayOrder = body.displayOrder;
    }
    const dn = await this.uow
      .TblNhaTuyenDungRepo()
      .getOne()
      .where((x) => x.idDoanhNghiep)
      .equal(body.idDoanhNghiep);
    _entity.idDoanhNghiep = dn;
    try {
      const res = await this.uow.TblTuyendungN70DkRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteND70LDNN(id: string): Promise<any> {
    const _entity: TblTuyendungN70Dk = await this.uow
      .TblTuyendungN70DkRepo()
      .getOne()
      .where((x) => x.idTuyenDung)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException('Không tìm thấy dữ liệu', HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TblTuyendungN70DkRepo().delete(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
