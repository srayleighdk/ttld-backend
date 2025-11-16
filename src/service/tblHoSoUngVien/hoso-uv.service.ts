import { parseDateOrDefault } from 'src/common/utils';
import * as fs from 'fs';
import * as path from 'path';
import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { createHosoUVDto, getHsUVDto } from 'src/common/dto/tblHoSoUngVien';
import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { UnitOfWork } from 'src/provider/unitOfWork';
import {
  convertDataUngVien,
  convertDataUngVienId,
} from 'src/utils/common.utils';
import { AuthService } from '../auth.service';
import { EncryptionService } from '../encrypt.service';
import { saveCvFile, saveHSUVAvatarFile } from 'src/common/fileUpload/multer';

@Injectable()
export class HosoUvService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
    private readonly encryptionService: EncryptionService,
  ) {}

  async getHosoUvAll(): Promise<any> {
    try {
      let query = this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('x')
        .leftJoinAndSelect('x.uvnvNganhnghe', 'nn')
        .leftJoinAndSelect('x.uvcmTrinhdo', 'td')
        .leftJoinAndSelect('x.uvDoituongchinhsach', 'dtcs')
        .leftJoinAndSelect('x.uvnvThoigian', 'tglv')
        .leftJoinAndSelect('x.uvnvVitrimongmuon', 'vtmm')
        .leftJoinAndSelect('x.uvHonnhan', 'hn')
        .leftJoinAndSelect('x.idDanToc', 'dt')
        .leftJoinAndSelect('x.uvTinhtrangtantat', 'tttt')
        .leftJoinAndSelect('x.uvnvHinhthuccongty', 'htct')
        .leftJoinAndSelect('x.tblVieclamUngViens', 'vluv');
      const totalQuery = await query.getCount();

      const _data = await query.getMany();
      const convertView = convertDataUngVien(_data, this.encryptionService);
      return convertView;
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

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

  async getHosoUv(model?: getHsUVDto): Promise<any> {
    const { limit, page, search, filter, mahuyen, matinh, maxa, idDn } = model;
    let offset = (page - 1) * limit || 0;
    try {
      let query = this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('x')
        .leftJoinAndSelect('x.uvnvNganhnghe', 'nn')
        .leftJoinAndSelect('x.uvcmTrinhdo', 'td')
        .leftJoinAndSelect('x.uvDoituongchinhsach', 'dtcs')
        .leftJoinAndSelect('x.uvnvThoigian', 'tglv')
        .leftJoinAndSelect('x.uvnvVitrimongmuon', 'vtmm')
        .leftJoinAndSelect('x.uvHonnhan', 'hn')
        .leftJoinAndSelect('x.idDanToc', 'dt')
        .leftJoinAndSelect('x.uvTinhtrangtantat', 'tttt')
        .leftJoinAndSelect('x.uvnvHinhthuccongty', 'htct')
        .leftJoinAndSelect('x.tblVieclamUngViens', 'vluv');
      const totalQuery = await query.getCount();
      if (search) {
        const formattedSearch = search.trim().replace(/\s+/g, ' ');
        query = query.where(`x.uvHoten LIKE N'%${formattedSearch}%'`);
      }

      if (filter) {
        if (filter === 1) {
          query.andWhere('x.uvDuyet = :isDuyet', { isDuyet: true });
        } else if (filter === 0) {
          query.andWhere('x.uvDuyet = :isDuyet', { isDuyet: false });
        }
      }

      if (matinh && matinh !== '%') {
        query.andWhere('x.idTinh = :Tinh', { Tinh: matinh });
      }
      if (mahuyen) {
        query.andWhere('x.idhuyen = :Huyen', { Huyen: mahuyen });
      }
      if (maxa) {
        query.andWhere('x.idxa = :Xa', { Xa: maxa });
      }
      if (idDn) {
        const listTuyendung = await this.uow
          .TblTuyenDungRepo()
          .getAll()
          .include((x) => x.tdNganhnghe)
          .include((x) => x.idDoanhNghiep)
          .where((x) => x.idDoanhNghiep.idDoanhNghiep)
          .equal(idDn);
        const listNNIds: number[] =
          listTuyendung && listTuyendung.map((x) => x.tdNganhnghe.nganhId);
        const listUv =
          listNNIds.length > 0 &&
          (await this.uow
            .TblHoSoUngVienRepo()
            .createQueryBuilder('uv')
            .select(['uv.id', 'uv.uvHoten'])
            .where('uv.uvnvNganhnghe.nganhId IN (:...ids)', { ids: listNNIds })
            .getMany());
        return {
          data: listUv || [],
          total: listUv.length,
          success: true,
          error: false,
          message: 'Get UV by NTD',
        };
      }
      query = query.skip(offset).take(limit || 200);
      const kichhoat = await query.where('x.uvHienthi = 1').getCount();
      const duyet = await query.where('x.uvDuyet = 1').getCount();
      const _data = await query.orderBy('x.createdDate', 'DESC').getMany();
      const convertView = convertDataUngVien(_data, this.encryptionService);
      const ketnoi = await this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('uvu')
        .select(['uvu.id'])
        .innerJoin(
          'tblChapNoi',
          'cn',
          'cn.idUngVien = uvu.id AND cn.idKetQua = 2',
        )
        .getCount();
      const covieclam = await this.uow
        .TblHoSoUngVienRepo()
        .createQueryBuilder('uvu')
        .select(['uvu.id'])
        .innerJoin(
          'tblVieclamUngVien',
          'vl',
          'vl.Iduv = uvu.id AND vl.MatVL = 0 AND vl.Status = 1',
        )
        .getCount();
      return {
        data: convertView,
        total: await query.getCount(),
        totalQuery,
        page: page,
        limit: limit,
        kichhoat,
        duyet,
        ketnoi,
        covieclam,
      };
    } catch (error) {
      return new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getHosoUvbyId(idUv: string): Promise<any> {
    let query = this.uow
      .TblHoSoUngVienRepo()
      .createQueryBuilder('x')
      .where('x.id = :idUv', { idUv })
      .leftJoinAndSelect('x.uvnvNganhnghe', 'nn')
      .leftJoinAndSelect('x.uvcmTrinhdo', 'td')
      .leftJoinAndSelect('x.uvDoituongchinhsach', 'dtcs')
      .leftJoinAndSelect('x.uvnvThoigian', 'tglv')
      .leftJoinAndSelect('x.uvnvVitrimongmuon', 'vtmm')
      .leftJoinAndSelect('x.uvHonnhan', 'hn')
      .leftJoinAndSelect('x.idDanToc', 'dt')
      .leftJoinAndSelect('x.uvTinhtrangtantat', 'tttt')
      .leftJoinAndSelect('x.uvnvHinhthuccongty', 'htct')
      .leftJoinAndSelect('x.tblVieclamUngViens', 'vluv');

    const _data = await query.getOne();
    const convertView = convertDataUngVienId(_data, this.encryptionService);
    return {
      data: convertView,
      nganhNghe: convertView.uvnvNganhnghe,
      nganhNgheId: convertView.uvnvNganhngheId,
    };
  }

  async createHosoUv(
    body: createHosoUVDto,
    author,
    avatarFile?: Express.Multer.File,
    cvFile?: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblHoSoUngVien = new TblHoSoUngVien();
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblHoSoUngVienRepo()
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

    if (
      body.uvnvVitrimongmuonid ||
      typeof body.uvnvVitrimongmuonid === 'number'
    ) {
      const Entity = await this.uow
        .TbDmChucDanhRepo()
        .getOne()
        .where((x) => x.maChucDanh)
        .equal(body.uvnvVitrimongmuonid);
      if (!Entity) {
        throw new HttpException(
          'uvnvVitrimongmuon không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvVitrimongmuon = Entity;
    }

    if (body.uvnvThoigianId || typeof body.uvnvThoigianId === 'number') {
      const Entity = await this.uow
        .TbDmTGLamViecRepo()
        .getOne()
        .where((x) => x.maThoigian)
        .equal(body.uvnvThoigianId);
      if (!Entity) {
        throw new HttpException(
          'uvnvThoigian không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvThoigian = Entity;
    }

    if (body.uvcmTrinhdoId || typeof body.uvcmTrinhdoId === 'number') {
      const Entity = await this.uow
        .TbDmTDHocvanRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.uvcmTrinhdoId);
      if (!Entity) {
        throw new HttpException(
          'uvcmTrinhdo không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvcmTrinhdo = Entity;
    }

    if (body.uvnvNganhngheId || typeof body.uvnvNganhngheId === 'number') {
      const Entity = await this.uow
        .TbDmNganhRepo()
        .getOne()
        .where((x) => x.nganhId)
        .equal(body.uvnvNganhngheId);
      if (!Entity) {
        throw new HttpException(
          'uvnvNganhnghe không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvNganhnghe = Entity;
    }
    const honnhannn: any = body.uvHonnhanId;
    if ((honnhannn && honnhannn !== '') || typeof honnhannn === 'boolean') {
      let Entity;
      if (honnhannn === true) {
        Entity = await this.uow
          .TblDmTtHonNhanRepo()
          .getOne()
          .where((x) => x.idTtHonNhan)
          .isTrue();
        if (!Entity) {
          throw new HttpException(
            'uvHonnhan không tồn tại!',
            HttpStatus.BAD_REQUEST,
          );
        }
      } else {
        Entity = await this.uow
          .TblDmTtHonNhanRepo()
          .getOne()
          .where((x) => x.idTtHonNhan)
          .equal(0);
        if (!Entity) {
          throw new HttpException(
            'uvHonnhan không tồn tại!',
            HttpStatus.BAD_REQUEST,
          );
        }
      }
      _entity.uvHonnhan = Entity;
    }

    if (body.idDanToc || typeof body.idDanToc === 'number') {
      const Entity = await this.uow
        .TbDmDanTocRepo()
        .getOne()
        .where((x) => x.idDt)
        .equal(body.idDanToc);
      if (!Entity) {
        throw new HttpException(
          'idDanToc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idDanToc = Entity;
    }

    if (
      body.uvnvHinhthuccongtyId ||
      typeof body.uvnvHinhthuccongtyId === 'number'
    ) {
      const Entity = await this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .getOne()
        .where((x) => x.maHinhthuc)
        .equal(body.uvnvHinhthuccongtyId);
      if (!Entity) {
        throw new HttpException(
          'uvnvHinhthuccongty không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvHinhthuccongty = Entity;
    }

    if (
      body.uvTinhtrangtantatId ||
      typeof body.uvTinhtrangtantatId === 'number'
    ) {
      const Entity = await this.uow
        .TbDmTTTanTatRepo()
        .getOne()
        .where((x) => x.tantatId)
        .equal(body.uvTinhtrangtantatId);
      if (!Entity) {
        throw new HttpException(
          'uvTinhtrangtantat không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvTinhtrangtantat = Entity;
    }

    if (
      body.uvDoituongchinhsachId ||
      typeof body.uvDoituongchinhsachId === 'number'
    ) {
      const Entity = await this.uow
        .TbDmDoituongRepo()
        .getOne()
        .where((x) => x.dtcsId)
        .equal(body.uvDoituongchinhsachId);
      if (!Entity) {
        throw new HttpException(
          'uvDoituongchinhsach không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvDoituongchinhsach = Entity;
    }
    const tienluong: any = body.uvnvTienluong;
    if (tienluong === '') {
      body.uvnvTienluong = 0;
    }
    if (!body.uvcmKinhnghiem) {
      body.uvcmKinhnghiem = 0;
    }
    delete body.uvDoituongchinhsachId;
    delete body.uvTinhtrangtantatId;
    delete body.uvnvHinhthuccongtyId;
    delete body.uvHonnhanId;
    delete body.uvnvNganhngheId;
    delete body.uvcmTrinhdoId;
    delete body.uvnvThoigianId;
    delete body.uvnvVitrimongmuonid;
    Object.assign(_entity, body);
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.uvNgaycap = parseDateOrDefault(body.uvNgaycap);
    _entity.uvNgaysinh = parseDateOrDefault(body.uvNgaysinh);
    _entity.ngayduyet = parseDateOrDefault(body.ngayduyet);
    _entity.uvPassword = this.encryptionService.encrypt(
      process.env.ENCRYPT_SECRET_KEY,
      body.uvPassword,
    );
    delete _entity.id;
    if (avatarFile) {
      try {
        // Save the avatar and set the URL path
        _entity.avatar = avatarFile.buffer;
        _entity.avatarUrl = await saveHSUVAvatarFile(avatarFile); // Pass avatarFile to save
      } catch (error) {
        throw new HttpException(
          `Failed to save avatar file: ${error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    if (cvFile) {
      try {
        // Save the CV file and set the URL path
        _entity.fileCv = await saveCvFile(cvFile); // Pass cvFile to save
      } catch (error) {
        throw new HttpException(
          `Failed to save CV file: ${error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    try {
      const res = await this.uow.TblHoSoUngVienRepo().create(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Thêm thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editHosoUv(
    id: string,
    body: createHosoUVDto,
    author,
    avatarFile?: Express.Multer.File,
    cvFile?: Express.Multer.File,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TblHoSoUngVien = await this.uow
      .TblHoSoUngVienRepo()
      .getById(id)
      .catch((err) => {
        throw new Error(err);
      });
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy Hồ sơ ứng viên!`,
        HttpStatus.NOT_FOUND,
      );
    }
    if (!body.displayOrder) {
      let getLength = await this.uow
        .TblHoSoUngVienRepo()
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

    if (cvFile) {
      if (_entity.fileCv) {
        const oldCvFilePath = path.join(
          __dirname,
          'common',
          'public',
          'cvs',
          _entity.fileCv,
        );
        if (fs.existsSync(oldCvFilePath)) {
          fs.unlinkSync(oldCvFilePath); // Delete old CV file
          console.log('unlink _entity.fileCv');
        }
        _entity.fileCv = ''; // Clear the old file reference
      }

      try {
        _entity.fileCv = await saveCvFile(cvFile); // Save the new CV
      } catch (error) {
        throw new HttpException(
          `Failed to save CV file: ${error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    } else if (!_entity.fileCv && !cvFile) {
      console.log('No new CV file uploaded, keeping existing data');
    }
    if (body.CV === 'null') {
      const oldCvFilePath = path.join(
        __dirname,
        'common',
        'public',
        'cvs',
        _entity.fileCv,
      );
      if (fs.existsSync(oldCvFilePath)) {
        fs.unlinkSync(oldCvFilePath); // Delete the old file
        console.log('unlink _entity.fileCv as user chose to delete it');
      }
      _entity.fileCv = ''; // Clear the file reference
    }
    if (avatarFile) {
      if (_entity.avatarUrl) {
        const oldAvatarFilePath = path.join(
          __dirname,
          'common',
          'public',
          'avatars', // Assuming avatars are stored in the 'avatars' directory
          _entity.avatarUrl,
        );
        if (fs.existsSync(oldAvatarFilePath)) {
          fs.unlinkSync(oldAvatarFilePath); // Delete old avatar file
          console.log('unlink _entity.avatarUrl');
        }
        _entity.avatarUrl = ''; // Clear the old avatar reference
      }
      try {
        _entity.avatar = avatarFile.buffer; // Store the avatar buffer
        _entity.avatarUrl = await saveHSUVAvatarFile(avatarFile); // Save new avatar file
      } catch (error) {
        throw new HttpException(
          `Failed to save avatar file: ${error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    } else if (!_entity.avatarUrl && !avatarFile) {
      console.log('No new avatar file uploaded, keeping existing data');
    }

    if (body.avatar === 'null') {
      const oldAvatarFilePath = path.join(
        __dirname,
        'common',
        'public',
        'avatars', // Assuming avatars are stored in the 'avatars' directory
        _entity.avatarUrl,
      );
      if (fs.existsSync(oldAvatarFilePath)) {
        fs.unlinkSync(oldAvatarFilePath); // Delete the old file
        console.log('unlink _entity.avatarUrl as user chose to delete it');
      }
      _entity.avatarUrl = ''; // Clear the avatar reference
    }
    // if (_entity.uvnvVitrimongmuon) {
    if (body.uvnvVitrimongmuonid) {
      const Entity = await this.uow
        .TbDmChucDanhRepo()
        .getOne()
        .where((x) => x.maChucDanh)
        .equal(body.uvnvVitrimongmuonid);
      if (!Entity) {
        throw new HttpException(
          'uvnvVitrimongmuon không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvVitrimongmuon = Entity;
    }
    // if (_entity.uvnvThoigian) {
    if (body.uvnvThoigianId) {
      const Entity = await this.uow
        .TbDmTGLamViecRepo()
        .getOne()
        .where((x) => x.maThoigian)
        .equal(body.uvnvThoigianId);
      if (!Entity) {
        throw new HttpException(
          'uvnvThoigian không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvThoigian = Entity;
    }
    // if (_entity.uvcmTrinhdo) {
    if (body.uvcmTrinhdoId) {
      const Entity = await this.uow
        .TbDmTDHocvanRepo()
        .getOne()
        .where((x) => x.hocvanId)
        .equal(body.uvcmTrinhdoId);
      if (!Entity) {
        throw new HttpException(
          'uvcmTrinhdo không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvcmTrinhdo = Entity;
    }
    // if (_entity.uvnvNganhnghe) {
    if (body.uvnvNganhngheId) {
      const Entity = await this.uow
        .TbDmNganhRepo()
        .getOne()
        .where((x) => x.nganhId)
        .equal(body.uvnvNganhngheId);
      if (!Entity) {
        throw new HttpException(
          'uvnvNganhnghe không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvNganhnghe = Entity;
    }
    const honnhannn: any = body.uvHonnhanId;
    console.log(`honnhannn: ${typeof honnhannn}`);
    if ((honnhannn && honnhannn !== '') || typeof honnhannn === 'boolean') {
      let Entity;
      if (honnhannn === true) {
        Entity = await this.uow
          .TblDmTtHonNhanRepo()
          .getOne()
          .where((x) => x.idTtHonNhan)
          .equal(1);
        if (!Entity) {
          throw new HttpException(
            'uvHonnhan không tồn tại!',
            HttpStatus.BAD_REQUEST,
          );
        }
      } else {
        Entity = await this.uow
          .TblDmTtHonNhanRepo()
          .getOne()
          .where((x) => x.idTtHonNhan)
          .equal(0);
        if (!Entity) {
          throw new HttpException(
            'uvHonnhan không tồn tại!',
            HttpStatus.BAD_REQUEST,
          );
        }
      }
      _entity.uvHonnhan = Entity;
    }

    if (body.idDanToc) {
      const Entity = await this.uow
        .TbDmDanTocRepo()
        .getOne()
        .where((x) => x.idDt)
        .equal(body.idDanToc);
      if (!Entity) {
        throw new HttpException(
          'idDanToc không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.idDanToc = Entity;
    }
    // if (_entity.uvnvHinhthuccongty) {
    if (body.uvnvHinhthuccongtyId) {
      const Entity = await this.uow
        .TbDmHinhThucDoanhNghiepRepo()
        .getOne()
        .where((x) => x.maHinhthuc)
        .equal(body.uvnvHinhthuccongtyId);
      if (!Entity) {
        throw new HttpException(
          'uvnvHinhthuccongty không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvnvHinhthuccongty = Entity;
    }
    // if (_entity.uvTinhtrangtantat) {
    if (body.uvTinhtrangtantatId) {
      const Entity = await this.uow
        .TbDmTTTanTatRepo()
        .getOne()
        .where((x) => x.tantatId)
        .equal(body.uvTinhtrangtantatId);
      if (!Entity) {
        throw new HttpException(
          'uvTinhtrangtantat không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvTinhtrangtantat = Entity;
    }
    // if (_entity.uvDoituongchinhsach) {
    if (body.uvDoituongchinhsachId) {
      const Entity = await this.uow
        .TbDmDoituongRepo()
        .getOne()
        .where((x) => x.dtcsId)
        .equal(body.uvDoituongchinhsachId);
      if (!Entity) {
        throw new HttpException(
          'uvDoituongchinhsach không tồn tại!',
          HttpStatus.BAD_REQUEST,
        );
      }
      _entity.uvDoituongchinhsach = Entity;
    }
    const tienluong: any = body.uvnvTienluong;
    if (tienluong === '') {
      body.uvnvTienluong = 0;
    }
    if (!body.uvcmKinhnghiem) {
      body.uvcmKinhnghiem = 0;
    }
    delete body.uvDoituongchinhsachId;
    delete body.uvTinhtrangtantatId;
    delete body.uvnvHinhthuccongtyId;
    delete body.uvHonnhanId;
    delete body.uvnvNganhngheId;
    delete body.uvcmTrinhdoId;
    delete body.uvnvThoigianId;
    delete body.uvnvVitrimongmuonid;
    delete body.uvDoituongchinhsach;
    delete body.uvTinhtrangtantat;
    delete body.uvnvHinhthuccongty;
    delete body.uvHonnhan;
    delete body.uvnvNganhnghe;
    delete body.uvcmTrinhdo;
    delete body.uvnvThoigian;
    delete body.uvnvVitrimongmuon;
    delete body.idDanToc;
    delete body.avatar;
    delete body.CV;
    delete body.fileCv;
    delete body.avatarUrl;
    delete body.tblVieclamUngViens;
    delete body.id;
    if (body.uvPassword !== _entity.uvPassword) {
      body.uvPassword = this.encryptionService.encrypt(
        process.env.ENCRYPT_SECRET_KEY,
        body.uvPassword,
      );
    }
    Object.assign(_entity, body);
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.uvNgaycap = parseDateOrDefault(body.uvNgaycap);
    _entity.uvNgaysinh = parseDateOrDefault(body.uvNgaysinh);
    _entity.ngayduyet = parseDateOrDefault(body.ngayduyet);
    try {
      const res = await this.uow.TblHoSoUngVienRepo().update(_entity);
      return {
        data: res,
        status: HttpStatus.OK,
        message: 'Cập nhật thành công!',
      };
    } catch (error) {
      console.log(error);
      console.log(error.message);
      console.log(_entity);
      console.log(body);
      console.log(HttpStatus.INTERNAL_SERVER_ERROR);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async updateUVImage(id: string, imagePath: string): Promise<TblHoSoUngVien> {
    const query = this.uow
      .TblHoSoUngVienRepo()
      .createQueryBuilder('x')
      .where('x.id = :id', { id: id });
    const uv: TblHoSoUngVien = await query.getOne();
    if (!uv) {
      throw new NotFoundException('Ứng viên not found');
    }
    if (uv.avatarUrl) {
      const oldFilePath = path.join(process.cwd(), uv.avatarUrl); // Use full stored path
      if (fs.existsSync(oldFilePath)) {
        try {
          await fs.promises.unlink(oldFilePath); // Use async method
          console.log(`Deleted old avatar: ${oldFilePath}`);
        } catch (error) {
          console.error(`Error deleting old avatar: ${error.message}`);
        }
      }
    }
    uv.avatarUrl = imagePath;
    await this.uow.TblHoSoUngVienRepo().update(uv);

    return uv;
  }

  async deleteHosoUv(id: string): Promise<any> {
    const _entity: TblHoSoUngVien = await this.uow
      .TblHoSoUngVienRepo()
      .getById(id)
      .catch((err) => {
        throw new Error(err);
      });
    if (!_entity) {
      throw new HttpException(
        `Không tìm thấy Hồ sơ ứng viên !`,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      const res = await this.uow.TblHoSoUngVienRepo().delete(_entity);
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
