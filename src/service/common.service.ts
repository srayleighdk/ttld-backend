import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ErrorConstant } from 'src/common/constant/error.constant';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { KhuCongnghiepDto } from 'src/common/dto/danhMuc.dto';
import { TblDmKhuCongNghiep } from 'src/entity/sql/TblDmKhuCongNghiep.entity';
import { convertDataId } from 'src/common/utils';

@Injectable()
export class CommonService {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
  ) {}

  async getDantoc(): Promise<any> {
    const resultDanToc = await this.uow
      .TbDmDanTocRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        // throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultDanToc };
  }

  async getTonGiao(): Promise<any> {
    const resultTonGiao = await this.uow
      .TbDmTongiaoRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultTonGiao };
  }

  async getKhuvuc(): Promise<any> {
    const resultKhuvuc = await this.uow
      .TbDmKhuVucRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultKhuvuc };
  }
  async getZone(): Promise<any> {
    const resultZone = await this.uow
      .TbDmVungRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultZone };
  }
  async getPhanLoai(): Promise<any> {
    const resultPhanLoai = await this.uow
      .TbDmLoaihongheoRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultPhanLoai };
  }
  async getbienDong(): Promise<any> {
    const resultbienDong = await this.uow
      .TbDmBiendongRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: resultbienDong };
  }
  async getQuanhe(): Promise<any> {
    const res = await this.uow
      .TbDmQuanhechuhoRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getCaphoc(): Promise<any> {
    const res = await this.uow
      .TbDmCaphocRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getGDPT(): Promise<any> {
    const res = await this.uow
      .TbDmTDVanhoaRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTdHocvan(): Promise<any> {
    const res = await this.uow
      .TbDmTDHocvanRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getBachoc(): Promise<any> {
    const res = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getChuyenMon(): Promise<any> {
    const res = await this.uow
      .TbDmChuyenMonRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getDoiTuong(): Promise<any> {
    const res = await this.uow
      .TbDmDoituongRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getStatusVieclam(): Promise<any> {
    const res = await this.uow
      .TbStatusVieclamRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getLoaiVieclam(): Promise<any> {
    const res = await this.uow
      .TbLoaiVieclamRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getLamCong(): Promise<any> {
    const res = await this.uow
      .TbLamcongRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTroCap(): Promise<any> {
    const res = await this.uow
      .TbHuongTroCapRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getNKt(): Promise<any> {
    const res = await this.uow
      .TbDmNNKinhteRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getVithevieclam(): Promise<any> {
    const res = await this.uow
      .TbDmVithevieclamRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getLoaihinhDn(): Promise<any> {
    const res = await this.uow
      .TbDmLoaiHinhDoanhNghiepRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getGdVieclam(): Promise<any> {
    const res = await this.uow
      .TbDmTinhTrangViecLamRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getLoaiThatnghiep(): Promise<any> {
    const res = await this.uow
      .TbDmLoaiThatnghiepRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTgThatnghiep(): Promise<any> {
    const res = await this.uow
      .TbDmTgThatnghiepRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getLydoNghiviec(): Promise<any> {
    const res = await this.uow
      .TbDmLydoNghiviecRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTbDmBacDaoTaoC2(): Promise<any> {
    const res = await this.uow
      .TbDmBacDaoTaoC2Repo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTblDmNgheXkld(): Promise<any> {
    const res = await this.uow
      .TblDmNgheXkldRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async gettblDmNgoaiNguDaoTao(): Promise<any> {
    const res = await this.uow
      .DmNgoaiNguDaoTaoRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getDmBacDaoTaoC3(): Promise<any> {
    const res = await this.uow
      .DmBacDaoTaoC3Repo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getTuyenDung(): Promise<any> {
    try {
      const [res, total] = await this.uow
        .TblTuyenDungRepo()
        .createQueryBuilder('td')
        .orderBy('td.createdDate', 'DESC')
        .where('td.tdSoluong > :tdSoluong', { tdSoluong: 0 })
        .leftJoinAndSelect('td.idDoanhNghiep', 'dn')
        .leftJoinAndSelect('td.tdNoilamviec', 'kv')
        .leftJoinAndSelect('td.tdYeuCauHocVan', 'hv')
        .leftJoinAndSelect('td.tdYeuCauTinHoc', 'th')
        .leftJoinAndSelect('td.tdNganhnghe', 'ng')
        .leftJoinAndSelect('td.tdThoigianlamviec', 'tg')
        .leftJoinAndSelect('td.tdYeuCauNgoaiNgu', 'nn')
        .leftJoinAndSelect('td.tdYeuCauGioiTinh', 'gt')
        .getManyAndCount();

      return { data: res, total };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  async getTainanTt(): Promise<any> {
    const res = await this.uow
      .TainanTtRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getKhuCongNghiep(): Promise<any> {
    const res = await this.uow
      .KhuCongNghiepRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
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
  async getThoiGianHoatDong(): Promise<any> {
    const res = await this.uow
      .ThoiGianHoatDongRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getTTHopdong(): Promise<any> {
    const res = await this.uow
      .TinhTrangHopdongRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: convertDataId('', 'ten', res) };
  }
  async getDotuoi(): Promise<any> {
    const res = await this.uow
      .TblDmDoTuoiRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });

    return { data: res };
  }
  async getTinhTp(): Promise<any> {
    const res = await this.uow
      .TblDmTinhThanhRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getYcgioitinh(): Promise<any> {
    const res = await this.uow
      .TblDmYeuCauGioiTinhRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getKieuchapnoi(): Promise<any> {
    const res = await this.uow
      .TblChapNoiKieuRepo()
      .getAll()
      .orderBy((x) => x.createdDate)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getKieuketqua(): Promise<any> {
    const res = await this.uow
      .TblChapNoiKetQuaRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getNgheDaotaoNH(): Promise<any> {
    const bachoc = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idNhom)
      .equal('NH');
    const bachocName = bachoc.idNhom;
    if (!bachocName) {
      return new HttpException(
        'Không tồn tại nhóm đào tạo',
        HttpStatus.CONFLICT,
      );
    }
    const res = await this.uow
      .TbDmNDaotaoNgheRepo()
      .getAll()
      .where((x) => x.bachoc)
      .equal(bachocName)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getNgheDaotaoSC(): Promise<any> {
    const bachoc = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idNhom)
      .equal('SC');
    const bachocName = bachoc.idNhom;
    if (!bachocName) {
      return new HttpException(
        'Không tồn tại nhóm đào tạo',
        HttpStatus.CONFLICT,
      );
    }
    const res = await this.uow
      .TbDmNDaotaoNgheRepo()
      .getAll()
      .where((x) => x.bachoc)
      .equal(bachocName)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getNgheDaotaoTC(): Promise<any> {
    const bachoc = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idNhom)
      .equal('TC');
    const bachocName = bachoc.idNhom;
    if (!bachocName) {
      return new HttpException(
        'Không tồn tại nhóm đào tạo',
        HttpStatus.CONFLICT,
      );
    }
    const res = await this.uow
      .TbDmNDaotaoNgheRepo()
      .getAll()
      .where((x) => x.bachoc)
      .equal(bachocName)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getNgheDaotaoCD(): Promise<any> {
    const bachoc = await this.uow
      .TbDmBacHocDaotaoRepo()
      .getOne()
      .where((x) => x.idNhom)
      .equal('CD');
    const bachocName = bachoc.idNhom;
    const res = await this.uow
      .TbDmNDaotaoNgheRepo()
      .getAll()
      .where((x) => x.bachoc)
      .equal(bachocName)
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getTrangthaiDk(): Promise<any> {
    const res = await this.uow
      .TblTrangthaiDangkyRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }
  async getTrangthaiHonNhan(): Promise<any> {
    const res = await this.uow
      .TblDmTtHonNhanRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getSelectLoaiBantin(): Promise<any> {
    const res = await this.uow
      .TtldDmloaibantinRepo()
      .typeormRepository.find({
        select: ['idLoaiBantin', 'tenLoaiBantin'],
        where: { show: true },
      })
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getSelectNhomtuoi(): Promise<any> {
    const res = await this.uow
      .TblDmNhomtuoiRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getMenuHinhthucthamgia(): Promise<any> {
    const res = await this.uow
      .TblDmHinhThucThamGiaRepo()
      .getAll()
      .catch((err) => {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      });
    return { data: res };
  }

  async getSelectMaubaocao(): Promise<any> {
    // const res = await this.uow
    //   .TtldDmloaibantinRepo()
    //   .typeormRepository.find({
    //     select: ['idLoaiBantin', 'tenLoaiBantin'],
    //     where: { show: true },
    //   })
    //   .catch((err) => {
    //     throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
    //   });
    return {
      data: [
        {
          id: 1,
          name: 'Mẫu 4P',
        },
        {
          id: 2,
          name: 'Mẫu 5P',
        },
        {
          id: 3,
          name: 'Mẫu 6P',
        },
        {
          id: 4,
          name: 'Mẫu CVL',
        },
        {
          id: 5,
          name: 'Mẫu BLĐ',
        },
      ],
    };
  }

  async getMenudubao(): Promise<any> {
    // const res = await this.uow
    //   .TtldDmloaibantinRepo()
    //   .typeormRepository.find({
    //     select: ['idLoaiBantin', 'tenLoaiBantin'],
    //     where: { show: true },
    //   })
    //   .catch((err) => {
    //     throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
    //   });
    return {
      data: [
        {
          id: 1,
          name: '1. Cơ cấu dân số địa phương (*)',
          href: ' 0',
        },
        {
          id: 2,
          name: '2. Chỉ tiêu KTXH địa phương (*)',
          href: ' 0',
        },
        {
          id: 3,
          name: '3. Bảng số liệu điều tra dân số (B1*)',
          href: ' 0',
        },
        {
          id: 4,
          name: '4. Bảng số liệu dân số theo năm (B2*)',
          href: ' 0',
        },
        {
          id: 5,
          name: '5. Bảng số liệu điều chỉnh trong kì (B3)',
          href: ' 0',
        },
        {
          id: 6,
          name: '6. Bảng sống rút gọn của dân số (B4)',
          href: ' 0',
        },
        {
          id: 7,
          name: '7. Số trẻ mới sinh trong kỳ (B8*)',
          href: ' 0',
        },
        {
          id: 8,
          name: '8. Tổng tỷ suất sinh (TFR*)',
          href: ' 0',
        },
        {
          id: 9,
          name: '9. Dự báo dân số theo giới tính (B5)',
          href: ' 0',
        },
        {
          id: 10,
          name: '10. Tỉ suất nhập cư di cư (B10*)',
          href: ' 0',
        },
        {
          id: 11,
          name: '11. Kết quả dự báo dân số tỉnh (B9)',
          href: ' 0',
        },
        {
          id: 12,
          name: '12. Dự báo nguồn lực lượng lao động',
          href: ' 0',
        },
      ],
    };
  }
}
