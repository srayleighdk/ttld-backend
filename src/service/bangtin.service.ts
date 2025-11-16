import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { EncryptionService } from './encrypt.service';
import { TmpBantinCvl } from 'src/entity/sql/TmpBantinCvl.entity';
import {
  CreateMau04TTLDDto,
  EditBangtinnoiboCVLDto,
  EditBangtinTinhDto,
  EditBangtinTinhListDto,
  EditCauhinhBangtinTinhDto,
  EditChitieuKTXHDto,
  EditCocaudansoDto,
  EditDubaoLLLDDto,
  EditDulieudansoB10Dto,
  EditDulieudansoB1Dto,
  EditDulieudansoB2Dto,
  EditDulieudansoB3Dto,
  EditDulieudansoB4Dto,
  EditDulieudansoB5Dto,
  EditDulieudansoB8Dto,
  EditDulieudansoB9Dto,
  EditMau04TTLDChitietDto,
  EditTysuatsinhTFRDto,
  getBangtinTinhChitietDto,
  getBangtinTinhDto,
  getCauhinhBangtinTinhDto,
  getDulieuDansoDto,
  getDulieuKTXHDto,
  getM04TTLDDto,
  PrmChitieuKTXHDto,
  PrmCocaudansoDto,
  PrmDubaoLLLDDto,
  PrmDulieudansoB10Dto,
  PrmDulieudansoB1Dto,
  PrmDulieudansoB2Dto,
  PrmDulieudansoB3Dto,
  PrmDulieudansoB4Dto,
  PrmDulieudansoB5Dto,
  PrmDulieudansoB8Dto,
  PrmDulieudansoB9Dto,
  PrmMau04TTLDChitietDto,
  PrmTysuatsinhTFRDto,
} from 'src/common/dto/bangtin.dto';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { TtldBantinDvvlChitiet } from 'src/entity/sql/TtldBantinDvvlChitiet.entity';
import { TtldBangSolieu } from 'src/entity/sql/TtldBangSolieu.entity';
import { TtldBantinDvvl } from 'src/entity/sql/TtldBantinDvvl.entity';
import { AuthService } from './auth.service';
import { parseDateOrDefault } from 'src/common/utils';
import { TblAppCtDanso } from 'src/entity/sql/TblAppCtDanso.entity';
import { TtldDansoB1 } from 'src/entity/sql/TtldDansoB1.entity';
import { TtldDansoB2 } from 'src/entity/sql/TtldDansoB2.entity';
import { TtldDansoB3 } from 'src/entity/sql/TtldDansoB3.entity';
import { TtldDansoB4 } from 'src/entity/sql/TtldDansoB4.entity';
import { TtldDansoB8 } from 'src/entity/sql/TtldDansoB8.entity';
import { TtldDansoTfr } from 'src/entity/sql/TtldDansoTfr.entity';
import { TtldDansoB5Dubao } from 'src/entity/sql/TtldDansoB5Dubao.entity';
import { TtldDansoB10 } from 'src/entity/sql/TtldDansoB10.entity';
import { TtldDansoB9Dubao } from 'src/entity/sql/TtldDansoB9Dubao.entity';
import { TtldDansoDubaoLd } from 'src/entity/sql/TtldDansoDubaoLd.entity';
import { TblAppCtktxh } from 'src/entity/sql/TblAppCtktxh.entity';
import { TtldMau04baocao } from 'src/entity/sql/TtldMau04baocao.entity';
import { TtldMau04Chitiet } from 'src/entity/sql/TtldMau04Chitiet.entity';

@Injectable()
export class BangtinTTLDService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
  ) {}
  async gettmpBantinCVL(): Promise<any> {
    try {
      let query = this.uow.TmpBantinCvlRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        // data: convertDataId('maQuocGia', 'tenQuocGia', _data),
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editBangtinnoiboCVL(id, model: EditBangtinnoiboCVLDto): Promise<any> {
    let _entity: TmpBantinCvl = await this.uow
      .TmpBantinCvlRepo()
      .getOne()
      .where((x) => x.idcode)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mục bản tin',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TmpBantinCvlRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteBangtinnoiboCVL(id): Promise<any> {
    const _entity: TmpBantinCvl = await this.uow
      .TmpBantinCvlRepo()
      .getOne()
      .where((x) => x.idcode)
      .equal(id);
    if (!_entity) {
      throw new HttpException(
        ErrorConstant.ITEM_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    try {
      await this.uow.TmpBantinCvlRepo().delete(_entity);
      return {
        status: HttpStatus.OK,
        message: 'Xoá thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // 2
  async getTtldBantinDvvlDanhsach(model: getBangtinTinhDto): Promise<any> {
    const { mau, idky, nambaocao, thoigian } = model;
    try {
      let query = this.uow.TtldBantinDvvlRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (idky) {
        query = query.andWhere('x.idky = :idky', { idky });
      }
      if (idky) {
        query = query.andWhere('x.idky = :idky', { idky });
      }

      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTtldBantinDvvlDanhsach(
    id,
    imagePath,
    body: EditBangtinTinhListDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    let _entity: TtldBantinDvvl = await this.uow
      .TtldBantinDvvlRepo()
      .getOne()
      .where((x) => x.idBantin)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy bản tin',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, body);
    _entity.imgWeb = imagePath;
    _entity.modifiredBy = _author.userName;
    _entity.createdBy = _author.userName;
    _entity.ngay = body.ngay ? parseDateOrDefault(body.ngay) : new Date();
    try {
      await this.uow.TtldBantinDvvlRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getTtldBantinDvvlChitiet(
    model: getBangtinTinhChitietDto,
  ): Promise<any> {
    // const { idNhom } = model;
    try {
      let query = this.uow.TtldBantinDvvlChitietRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        // data: convertDataId('maQuocGia', 'tenQuocGia', _data),
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getTtldBantinDvvlMenu(): Promise<any> {
    try {
      let query = this.uow
        .TtldDmNhomsolieuRepo()
        .createQueryBuilder('x')
        .select(['x.idNhom', 'x.tieude'])
        .where('x.status = 1');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTtldBantinDvvlChitiet(id, model: EditBangtinTinhDto): Promise<any> {
    let _entity: TtldBantinDvvlChitiet = await this.uow
      .TmpBantinCvlRepo()
      .getOne()
      .where((x) => x.idcode)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mục bản tin',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldBantinDvvlChitietRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // async deleteTtldBantinDvvlChitiet(id): Promise<any> {
  //   const _entity: TtldBantinDvvlChitiet = await this.uow
  //     .TtldBantinDvvlChitietRepo()
  //     .getOne()
  //     .where((x) => x.idBantin)
  //     .equal(id);
  //   if (!_entity) {
  //     throw new HttpException(
  //       ErrorConstant.ITEM_NOT_FOUND,
  //       HttpStatus.NOT_FOUND,
  //     );
  //   }
  //   try {
  //     await this.uow.TtldBantinDvvlChitietRepo().delete(_entity);
  //     return {
  //       status: HttpStatus.OK,
  //       message: 'Xoá thành công !',
  //     };
  //   } catch (error) {
  //     throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
  //   }
  // }

  // cauhinh ttdvvl
  async getCauhinhBantinDvvl(model: getCauhinhBangtinTinhDto): Promise<any> {
    const { idNhom } = model;
    try {
      let query = this.uow.TtldBangSolieuRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        // data: convertDataId('maQuocGia', 'tenQuocGia', _data),
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editCauhinhBantinDvvl(
    id,
    model: EditCauhinhBangtinTinhDto,
  ): Promise<any> {
    let _entity: TtldBangSolieu = await this.uow
      .TtldBangSolieuRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mục bản tin',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldBangSolieuRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getCocaudanso(model: getDulieuDansoDto): Promise<any> {
    const { namGoc, namThongke, namDubao } = model;
    try {
      let query = this.uow.TblAppCtDansoRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
        if (namThongke) {
          query.andWhere('x.nam BETWEEN :namGoc AND :namThongke', {
            namGoc,
            namThongke,
          });
        }
      }
      const [tinh, huyen, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        this.uow.TbDmHuyenRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const tentinh = tinh.find((item) => item.matinh === element.maTinh);
        const tenhuyen = huyen.find((item) => item.mahuyen === element.maHuyen);
        return {
          ...element,
          tenTinh: tentinh ? tentinh.tentinh : '',
          tenHuyen: tenhuyen ? tenhuyen.tenhuyen : '',
        };
      });
      const groupedData = Object.values(
        mappedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editCocaudanso(
    id: PrmCocaudansoDto,
    model: EditCocaudansoDto,
  ): Promise<any> {
    const { maHuyen, nam } = id;
    let _entity: TblAppCtDanso = await this.uow
      .TblAppCtDansoRepo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.maHuyen)
      .equal(maHuyen)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TblAppCtDansoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getChitieuKTXH(model: getDulieuKTXHDto): Promise<any> {
    const { idNhom, namGoc, namDubao } = model;
    try {
      let query = this.uow.TblAppCtktxhRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (idNhom) {
        query = query.where('x.idNhom = :idNhom', { idNhom });
      }
      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
        if (namDubao) {
          query.andWhere('x.nam BETWEEN :namGoc AND :namDubao', {
            namGoc,
            namDubao,
          });
        }
      }
      const _data = await query.getMany();
      const groupedData = Object.values(
        _data.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editChitieuKTXH(
    id: PrmChitieuKTXHDto,
    model: EditChitieuKTXHDto,
  ): Promise<any> {
    const { idChitieu, idNhom, nam } = id;
    let _entity: TblAppCtktxh = await this.uow
      .TblAppCtktxhRepo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idChitieu)
      .equal(idChitieu)
      .and((x) => x.idNhom)
      .equal(idNhom);
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    _entity.chitieu = model.chitieu;
    _entity.donvi = model.donvi;
    _entity.gtcuoinam = model.gtcuoinam;
    _entity.gtdaunam = model.gtdaunam;
    _entity.status = model.status;
    _entity.tongso = model.tongso;
    _entity.tyleGdp = model.tyleGdp;
    _entity.tylecuoinam = model.tylecuoinam;
    _entity.tyledaunam = model.tyledaunam;
    try {
      await this.uow.TblAppCtktxhRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB1(model: getDulieuDansoDto): Promise<any> {
    const { namGoc } = model;
    try {
      let query = this.uow.TtldDansoB1Repo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const count = await query.getCount();
      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
      }
      const [queryNhomtuoi, tinh, _data] = await Promise.all([
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const nhomtuoi = queryNhomtuoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const Tinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenNhomtuoi: nhomtuoi ? nhomtuoi.nhomtuoi : '',
          tenTinh: Tinh ? Tinh.tentinh : '',
        };
      });
      const groupedData = Object.values(
        mappedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB1(
    id: PrmDulieudansoB1Dto,
    model: EditDulieudansoB1Dto,
  ): Promise<any> {
    const { idNhomtuoi, nam } = id;
    let _entity: TtldDansoB1 = await this.uow
      .TtldDansoB1Repo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB1Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB2(model: getDulieuDansoDto): Promise<any> {
    const { namGoc, namDubao } = model;
    try {
      let query = this.uow.TtldDansoB2Repo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const count = await query.getCount();
      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
        if (namDubao) {
          query.andWhere('x.nam BETWEEN :namGoc AND :namDubao', {
            namGoc,
            namDubao,
          });
        }
      }
      const [tinh, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const Tinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenTinh: Tinh ? Tinh.tentinh : '',
        };
      });
      return {
        data: mappedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB2(
    parm: PrmDulieudansoB2Dto,
    model: EditDulieudansoB2Dto,
  ): Promise<any> {
    const { matinh, nam } = parm;
    let _entity: TtldDansoB2 = await this.uow
      .TtldDansoB2Repo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.matinh)
      .equal(matinh)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB2Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB3(model: getDulieuDansoDto): Promise<any> {
    const { namDubao, namGoc, namThongke } = model;
    try {
      let query = this.uow.TtldDansoB3Repo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
        if (namDubao) {
          query.andWhere('x.nam BETWEEN :namGoc AND :namDubao', {
            namGoc,
            namDubao,
          });
        }
      }
      const [Nhomtuoi, tinh, _data] = await Promise.all([
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const dataNhomtuoi = Nhomtuoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenNhomtuoi: dataNhomtuoi ? dataNhomtuoi.tuoi : '',
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const groupedData = Object.values(
        mappedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB3(
    parm: PrmDulieudansoB3Dto,
    model: EditDulieudansoB3Dto,
  ): Promise<any> {
    const { idNhomtuoi, nam } = parm;
    let _entity: TtldDansoB3 = await this.uow
      .TtldDansoB3Repo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB3Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB4(model: getDulieuDansoDto): Promise<any> {
    const { namThongke } = model;
    try {
      let query = this.uow
        .TtldDansoB4Repo()
        .createQueryBuilder('x')
        .orderBy('x.idGiotinh', 'DESC');
      const totalQuery = await query.getCount();
      if (namThongke) {
        query = query.where('x.tuNam = :namThongke', { namThongke });
      }
      const [gioiTinh, nhomTUoi, tinh, _data] = await Promise.all([
        this.uow.TblDmGioiTinhRepo().getAll(),
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const gt = gioiTinh.find(
          (item) => item.idGioiTinh === element.idGiotinh,
        );
        const nt = nhomTUoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenGioiTinh: gt ? gt.tenGioiTinh : '',
          tenNhomtuoi: nt ? nt.nhomtuoi : '',
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const count = await query.getCount();
      return {
        data: mappedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB4(
    parm: PrmDulieudansoB4Dto,
    model: EditDulieudansoB4Dto,
  ): Promise<any> {
    const { idNhomtuoi, idGiotinh } = parm;
    let _entity: TtldDansoB4 = await this.uow
      .TtldDansoB4Repo()
      .getOne()
      .where((x) => x.idGiotinh)
      .equal(idGiotinh)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB4Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB8(
    parm: PrmDulieudansoB8Dto,
    model: EditDulieudansoB8Dto,
  ): Promise<any> {
    const { idNhomtuoi, nam } = parm;
    let _entity: TtldDansoB8 = await this.uow
      .TtldDansoB8Repo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB8Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB5(model: getDulieuDansoDto): Promise<any> {
    const { namDubao, namThongke } = model;
    try {
      let query = this.uow.TtldDansoB5DubaoRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      if (namThongke) {
        query = query.where('x.nam >= :namThongke', { namThongke });
        if (namDubao) {
          query.andWhere('x.nam BETWEEN :namThongke AND :namDubao', {
            namThongke,
            namDubao,
          });
        }
      }

      const [nhomTUoi, tinh, _data] = await Promise.all([
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const nt = nhomTUoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenNhomtuoi: nt ? nt.nhomtuoi : '',
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const groupedData = Object.values(
        mappedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB5(
    parm: PrmDulieudansoB5Dto,
    model: EditDulieudansoB5Dto,
  ): Promise<any> {
    const { idNhomtuoi, nam } = parm;
    let _entity: TtldDansoB5Dubao = await this.uow
      .TtldDansoB5DubaoRepo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB5DubaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB8(model: getDulieuDansoDto): Promise<any> {
    try {
      let query = this.uow.TtldDansoB8Repo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const [nhomTUoi, tinh, _data] = await Promise.all([
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const nt = nhomTUoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenNhomtuoi: nt ? nt.nhomtuoi : '',
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const count = await query.getCount();
      return {
        data: mappedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB9(model: getDulieuDansoDto): Promise<any> {
    try {
      let query = this.uow.TtldDansoB9DubaoRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const [nhomTUoi, tinh, _data] = await Promise.all([
        this.uow.TblDmNhomtuoiRepo().getAll(),
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const nt = nhomTUoi.find(
          (item) => item.idNhomtuoi === element.idNhomtuoi,
        );
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenNhomtuoi: nt ? nt.nhomtuoi : '',
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const groupedData = Object.values(
        mappedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );
      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB9(
    parm: PrmDulieudansoB9Dto,
    model: EditDulieudansoB9Dto,
  ): Promise<any> {
    const { nam, idNhomtuoi } = parm;
    let _entity: TtldDansoB9Dubao = await this.uow
      .TtldDansoB9DubaoRepo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.idNhomtuoi)
      .equal(idNhomtuoi)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB9DubaoRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDulieudansoB10(model: getDulieuDansoDto): Promise<any> {
    try {
      let query = this.uow.TtldDansoB10Repo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const [tinh, _data] = await Promise.all([
        this.uow.TbDmTinhRepo().getAll(),
        query.getMany(),
      ]);
      const mappedData = _data.map((element) => {
        const datatinh = tinh.find((item) => item.matinh === element.matinh);
        return {
          ...element,
          tenTinh: datatinh ? datatinh.tentinh : '',
        };
      });
      const count = await query.getCount();
      return {
        data: mappedData,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editDulieudansoB10(
    parm: PrmDulieudansoB10Dto,
    model: EditDulieudansoB10Dto,
  ): Promise<any> {
    const { nam } = parm;
    let _entity: TtldDansoB10 = await this.uow
      .TtldDansoB10Repo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoB10Repo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getDubaoLLLD(model: getDulieuDansoDto): Promise<any> {
    const { namGoc, namDubao } = model;
    try {
      let query = this.uow.TtldDansoDubaoLdRepo().createQueryBuilder('x');

      if (namGoc) {
        query = query.where('x.nam >= :namGoc', { namGoc });
        if (namDubao) {
          query.andWhere('x.nam BETWEEN :namGoc AND :namDubao', {
            namGoc,
            namDubao,
          });
        }
      }

      const _data = await query.getMany();

      // Thực hiện các phép tính toán
      const processedData = _data.map((item) => {
        const tongsoDTN =
          item.tongLlld && item.tyleDnt
            ? Math.round((item.tongLlld * item.tyleDnt) / 100)
            : 0;
        const tongcungDTN =
          item.tongLlld && item.tyleDnt && item.tyleDtntgld
            ? Math.round(
                (item.tongLlld * item.tyleDnt * item.tyleDtntgld) / 10000,
              )
            : 0;
        const tyleDSLD =
          item.tongDs && item.tongDsld
            ? parseFloat(((item.tongDsld / item.tongDs) * 1.0).toFixed(4))
            : 0;
        const tyleLLLD =
          item.tongDsld && item.tongLlld
            ? parseFloat(((item.tongLlld / item.tongDsld) * 1.0).toFixed(4))
            : 0;

        return {
          ...item,
          tongsoDTN,
          tongcungDTN,
          tyleDSLD,
          tyleLLLD,
        };
      });

      // Nhóm dữ liệu theo năm
      const groupedData = Object.values(
        processedData.reduce((acc, item) => {
          if (!acc[item.nam]) {
            acc[item.nam] = {
              nam: item.nam,
              data: [],
            };
          }
          acc[item.nam].data.push(item);
          return acc;
        }, {}),
      );

      const count = await query.getCount();
      return {
        data: groupedData,
        total: count,
        totalQuery: _data.length,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async editDubaoLLLD(
    parm: PrmDubaoLLLDDto,
    model: EditDubaoLLLDDto,
  ): Promise<any> {
    const { nam, matinh } = parm;
    let _entity: TtldDansoDubaoLd = await this.uow
      .TtldDansoDubaoLdRepo()
      .getOne()
      .where((x) => x.nam)
      .equal(nam)
      .and((x) => x.matinh)
      .equal(matinh)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoDubaoLdRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getTysuatsinhTFR(model: getDulieuDansoDto): Promise<any> {
    try {
      let query = this.uow.TtldDansoTfrRepo().createQueryBuilder('x');
      // .orderBy('x.displayOrder', 'DESC');
      const totalQuery = await query.getCount();
      const _data = await query.getMany();
      const count = await query.getCount();
      return {
        // data: convertDataId('maQuocGia', 'tenQuocGia', _data),
        data: _data,
        total: count,
        totalQuery,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async editTysuatsinhTFR(
    parm: PrmTysuatsinhTFRDto,
    model: EditTysuatsinhTFRDto,
  ): Promise<any> {
    const { thutu } = parm;
    let _entity: TtldDansoTfr = await this.uow
      .TtldDansoTfrRepo()
      .getOne()
      .where((x) => x.thutu)
      .equal(thutu)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Item',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldDansoTfrRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getMau04TTLD(model: getM04TTLDDto): Promise<any> {
    const { denthang, matinh, nam, tuthang } = model;
    let query = this.uow.TtldMau04baocaoRepo().createQueryBuilder('ct');
    const totalQuery = await query.getCount();
    if (matinh) {
      query = query.andWhere('ct.matinh = :matinh ', { matinh });
    }
    if (nam) {
      query = query.andWhere('ct.nambaocao = :nam ', { nam });
    }
    if (tuthang) {
      query = query.andWhere('ct.thangbaocao >= :tuthang ', { tuthang });
    }
    if (denthang) {
      query = query.andWhere('ct.thangbaocao <= :denthang ', { denthang });
    }
    const _data = await query.getMany();
    const total = await query.getCount();
    return {
      data: _data,
      total,
      totalQuery,
      status: HttpStatus.OK,
    };
  }

  async getMau04TTLDChitiet(id: string): Promise<any> {
    let query = this.uow.TtldMau04ChitietRepo().createQueryBuilder('ct');
    const totalQuery = await query.getCount();
    const _data = await query.getMany();
    const total = await query.getCount();
    return {
      data: _data,
      total,
      totalQuery,
      status: HttpStatus.OK,
    };
  }

  async editMau04TTLDChitiet(
    parm: PrmMau04TTLDChitietDto,
    model: EditMau04TTLDChitietDto,
  ): Promise<any> {
    const { id, idBaocao } = parm;
    let _entity: TtldMau04Chitiet = await this.uow
      .TtldMau04ChitietRepo()
      .getOne()
      .where((x) => x.id)
      .equal(id)
      .and((x) => x.idBaocao)
      .equal(idBaocao)
      .catch((err) => {
        throw err;
      });
    if (!_entity) {
      throw new HttpException(
        {
          message: 'Không tìm thấy Mục này !',
          status: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    Object.assign(_entity, model);
    try {
      await this.uow.TtldMau04ChitietRepo().update(_entity);
      return {
        data: _entity,
        message: 'Cập nhật thành công !',
        status: HttpStatus.OK,
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async addMau04TTLD(body: CreateMau04TTLDDto, author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity: TtldMau04baocao = new TtldMau04baocao();
    Object.assign(_entity, body);
    _entity.createdBy = _author === null ? author.name : _author.userName;
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.createdDate = new Date();
    _entity.modifiredDate = new Date();
    _entity.ngaybaocao = parseDateOrDefault(body.ngaybaocao);
    if (!_entity.displayOrder) {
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
      _entity.displayOrder = body.displayOrder;
    }
    if (typeof body.status === 'string') {
      body.status = body.status === 'true';
    }
    _entity.status = body.status;
    try {
      const res = await this.uow.TtldMau04baocaoRepo().create(_entity);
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

  async editMau04TTLD(
    idBaocao: string,
    body: CreateMau04TTLDDto,
    author,
  ): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    const _entity = await this.uow
      .TtldMau04baocaoRepo()
      .getOne()
      .where((x) => x.idBaocao)
      .equal(idBaocao);
    if (!_entity) {
      throw new HttpException(
        'Phiếu M04TT01 không tồn tại!',
        HttpStatus.BAD_REQUEST,
      );
    }
    Object.assign(_entity, body);
    _entity.modifiredBy = _author === null ? author.name : _author.userName;
    _entity.modifiredDate = new Date();
    _entity.ngaybaocao = parseDateOrDefault(body.ngaybaocao);
    try {
      const res = await this.uow.TtldMau04baocaoRepo().update(_entity);
      return {
        data: `idBaocao: ${res.idBaocao}`,
        status: HttpStatus.OK,
        error: false,
        success: true,
        message: 'Sửa thành công !',
      };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async deleteMau04TTLD(id: string): Promise<any> {
    const _entity = await this.uow
      .TtldMau04baocaoRepo()
      .getOne()
      .where((x) => x.idBaocao)
      .equal(id);
    if (!_entity) {
      throw new HttpException(`Không tìm thấy Phiếu !`, HttpStatus.NOT_FOUND);
    }
    try {
      const res = await this.uow.TtldMau04baocaoRepo().delete(_entity);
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
