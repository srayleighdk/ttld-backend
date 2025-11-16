import { Injectable, Scope } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { LinqRepository } from 'typeorm-linq-repository';
import { TbUser } from 'src/entity/sql/TbUser.entity';
import { TbMenuAdmin } from 'src/entity/sql/TbMenuAdmin.entity';
import { TbUserGroup } from 'src/entity/sql/TbUserGroup.entity';
import { TbMenuApplication } from 'src/entity/sql/TbMenuApplication.entity';
import { TblDmChucDanh } from 'src/entity/sql/TblDmChucDanh.entity';
import { TblDmChuyenMon } from 'src/entity/sql/TblDmChuyenMon.entity';
import { TblDmTinhTrangTanTat } from 'src/entity/sql/TblDmTinhTrangTanTat.entity';
import { TblDmDoiTuongChinhSach } from 'src/entity/sql/TblDmDoiTuongChinhSach.entity';
import { TblDmThoiGianLamViec } from 'src/entity/sql/TblDmThoiGianLamViec.entity';
import { TblDmNganh } from 'src/entity/sql/TblDmNganh.entity';
import { TblDmNhomNganh } from 'src/entity/sql/TblDmNhomNganh.entity';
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
import { TblDmnhanvien } from 'src/entity/sql/TblDmnhanvien.entity';
import { TblDmHinhthuctuyendung } from 'src/entity/sql/TblDmHinhthuctuyendung.entity';
import { TblDmNganhHoc } from 'src/entity/sql/TblDmNganhHoc.entity';
import { TblDmThon } from 'src/entity/sql/TblDmThon.entity';
import { TblDmkynang } from 'src/entity/sql/TblDmkynang.entity';
import { TblDkLamviec } from 'src/entity/sql/TblDkLamviec.entity';
import { TblDmkinhnghiem } from 'src/entity/sql/TblDmkinhnghiem.entity';
import { TblDmPhucloi } from 'src/entity/sql/TblDmPhucloi.entity';
import { TblDmHinhthucLamviec } from 'src/entity/sql/TblDmHinhthucLamviec.entity';
import { TblDmMucdichLamviec } from 'src/entity/sql/TblDmMucdichLamviec.entity';
import { TblDmLoaihdld } from 'src/entity/sql/TblDmLoaihdld.entity';
import { TblDmMucLuong } from 'src/entity/sql/TblDmMucLuong.entity';
import { TblDmCaLamViec } from 'src/entity/sql/TblDmCaLamViec.entity';
import { TblPhongban } from 'src/entity/sql/TblPhongban.entity';
import { TblDmVithevieclam } from 'src/entity/sql/TblDmVithevieclam.entity';
import { TblDmLoaiHinhNoilamviec } from 'src/entity/sql/TblDmLoaiHinhNoilamviec.entity';
import { TblDmLoaiThatnghiep } from 'src/entity/sql/TblDmLoaiThatnghiep.entity';
import { TblDmTgThatnghiep } from 'src/entity/sql/TblDmTgThatnghiep.entity';
import { TblDmLoaiBh } from 'src/entity/sql/TblDmLoaiBh.entity';
import { TblDmhocvi } from 'src/entity/sql/TblDmhocvi.entity';
import { TblDmQuymoLd } from 'src/entity/sql/TblDmQuymoLd.entity';
import { TblDmCapduyet } from 'src/entity/sql/TblDmCapduyet.entity';
import { TblAppDonvi } from 'src/entity/sql/TblAppDonvi.entity';
import { TblDKyDtn } from 'src/entity/sql/TblDKyDtn.entity';
import { TblHoSoUngVien } from 'src/entity/sql/TblHoSoUngVien.entity';
import { TblNhaTuyenDung } from 'src/entity/sql/TblNhaTuyenDung.entity';
import { TbUserGroupApplication } from 'src/entity/sql/TbUserGroupApplication.entity';
import { TblDmHogiadinh } from 'src/entity/sql/TblDmHogiadinh.entity';
import { TblMau03Tt11 } from 'src/entity/sql/TblMau03Tt11.entity';
import { TblDmKhuVuc } from 'src/entity/sql/TblDmKhuVuc.entity';
import { TblDmVung } from 'src/entity/sql/TblDmVung.entity';
import { TblDmLoaihongheo } from 'src/entity/sql/TblDmLoaihongheo.entity';
import { TblDmBiendong } from 'src/entity/sql/TblDmBiendong.entity';
import { TblMau02Tt11 } from 'src/entity/sql/TblMau02Tt11.entity';
import { TblDmThanhvienGd } from 'src/entity/sql/TblDmThanhvienGd.entity';
import { TblDmQuanhechuho } from 'src/entity/sql/TblDmQuanhechuho.entity';
import { TblDmCaphoc } from 'src/entity/sql/TblDmCaphoc.entity';
import { TblDmStatusViecLam } from 'src/entity/sql/TblDmStatusViecLam.entity';
import { TblDmStatusDg } from 'src/entity/sql/TblDmStatusDG.entity';
import { TblDmLoaiViecLam } from 'src/entity/sql/TblDmLoaiViecLam.entity';
import { TblDmLamcong } from 'src/entity/sql/TblDmLamcong.entity';
import { TblDmHuongtrocap } from 'src/entity/sql/TblDmHuongtrocap.entity';
import { TblMau03Apli } from 'src/entity/sql/TblMau03Apli.entity';
import { TblMau03Pli } from 'src/entity/sql/TblMau03Pli.entity';
import { TmpGroupFamily } from 'src/entity/sql/TmpGroupFamily.entity';
import { TblDmHogiadinhBd } from 'src/entity/sql/TblDmHogiadinhBd.entity';
import { TmpFamily } from 'src/entity/sql/TmpFamily.entity';
import { TblDmHogiadinhInfo } from 'src/entity/sql/TblDmHogiadinhInfo.entity';
import { TtldMau03Ldnn } from 'src/entity/sql/TtldMau03Ldnn.entity';
import { TblDmTinhTrangViecLam } from 'src/entity/sql/TblDmTinhTrangViecLam.entity';
import { TblM28Biendong } from 'src/entity/sql/TblM28Biendong.entity';
import { TblDmLydoNghiviec } from 'src/entity/sql/TblDmLydoNghiviec.entity';
import { TblDmNguyenNhanThatNghiep } from 'src/entity/sql/TblDmNguyenNhanThatNghiep.entity';
import { TblDmBacDaoTaoC2 } from 'src/entity/sql/TblDmBacDaoTaoC2.entity';
import { TblDmNgheXkld } from 'src/entity/sql/TblDmNgheXkld.entity';
import { TblM01Plind23 } from 'src/entity/sql/TblM01Plind23.entity';
import { TblMau02Pli } from 'src/entity/sql/TblMau02Pli.entity';
import { TblM01aPli } from 'src/entity/sql/TblM01aPli.entity';
import { TblMau01Tt11 } from 'src/entity/sql/TblMau01Tt11.entity';
import { TtldMau01cung } from 'src/entity/sql/TtldMau01cung.entity';
import { TblM28TainanLd } from 'src/entity/sql/TblM28TainanLd.entity';
import { TblDmNgoaiNguDaoTao } from 'src/entity/sql/TblDmNgoaiNguDaoTao.entity';
import { TblMau02Kn } from 'src/entity/sql/TblMau02Kn.entity';
import { TblDmBacDaoTaoC3 } from 'src/entity/sql/TblDmBacDaoTaoC3.entity';
import { TblTuyenDung } from 'src/entity/sql/TblTuyenDung.entity';
import { TblDmTainanTt } from 'src/entity/sql/TblDmTainanTt.entity';
import { TblDmKhuCongNghiep } from 'src/entity/sql/TblDmKhuCongNghiep.entity';
import { BhtnVeTinh } from 'src/entity/sql/BhtnVeTinh.entity';
import { BhtnKhoadaotao } from 'src/entity/sql/BhtnKhoadaotao.entity';
import { TblDmThoiGianHoatDong } from 'src/entity/sql/TblDmThoiGianHoatDong.entity';
import { TblM04Plin23 } from 'src/entity/sql/TblM04Plin23.entity';
import { TblM05Plin23 } from 'src/entity/sql/TblM05Plin23.entity';
import { TtldMau02cau } from 'src/entity/sql/TtldMau02cau.entity';
import { TbHosoungvien } from 'src/entity/sql/TbHosoungvien.entity';
import { TblDmTinhTrangHopdong } from 'src/entity/sql/TblDmTinhTrangHopdong.entity';
import { TblM28info } from 'src/entity/sql/TblM28info.entity';
import { TblM01Plikn } from 'src/entity/sql/TblM01Plikn.entity';
import { TblChapNoi } from 'src/entity/sql/TblChapNoi.entity';
import { TblChapNoiKetQua } from 'src/entity/sql/TblChapNoiKetQua.entity';
import { TblChapNoiKieu } from 'src/entity/sql/TblChapNoiKieu.entity';
import { TblM05solieu } from 'src/entity/sql/TblM05solieu.entity';
import { TblDmNoiDaotao } from 'src/entity/sql/TblDmNoiDaotao.entity';
import { TblDmDoTuoi } from 'src/entity/sql/TblDmDoTuoi.entity';
import { TblDKySgd } from 'src/entity/sql/TblDKySgd.entity';
import { TblDKyXkld } from 'src/entity/sql/TblDKyXkld.entity';
import { TblDKyHocnghe } from 'src/entity/sql/TblDKyHocnghe.entity';
import { TblDmTinhThanh } from 'src/entity/sql/TblDmTinhThanh.entity';
import { TblDmYeuCauGioiTinh } from 'src/entity/sql/TblDmYeuCauGioiTinh.entity';
import { TblDmLichHen } from 'src/entity/sql/TblDmLichHen.entity';
import { TblDmLoaiLichHen } from 'src/entity/sql/TblDmLoaiLichHen.entity';
import { TblDmPhienGiaoDich } from 'src/entity/sql/TblDmPhienGiaoDich.entity';
import { TblTuyenDungInvite } from 'src/entity/sql/TblTuyenDungInvite.entity';
import { TblVieclamUngVien } from 'src/entity/sql/TblVieclamUngVien.entity';
import { TblDmGioiTinh } from 'src/entity/sql/TblDmGioiTinh.entity';
import { TblDmKhaNangTaiChinh } from 'src/entity/sql/TblDmKhaNangTaiChinh.entity';
import { TblDmTrangThai } from 'src/entity/sql/TblDmTrangThai.entity';
import { TblDmTtHoChieu } from 'src/entity/sql/TblDmTtHoChieu.entity';
import { TblDmTtHonNhan } from 'src/entity/sql/TblDmTtHonNhan.entity';
import { TblDmTtHoSo } from 'src/entity/sql/TblDmTtHoSo.entity';
import { TblDmTtkqpv } from 'src/entity/sql/TblDmTtkqpv.entity';
import { TblDmTrangThaiTrungTuyen } from 'src/entity/sql/TblDmTrangThaiTrungTuyen.entity';
import { TblTrangthaiDangky } from 'src/entity/sql/TblTrangthaiDangky.entity';
import { TblDmChinhsachLuong } from 'src/entity/sql/TblDmChinhSachLuong.entity';
import { TblM05Info } from 'src/entity/sql/TblM05Info.entity';
import { TblDaidienNtd } from 'src/entity/sql/TblDaidienNtd.entity';
import { TbUserPermissionWeb } from 'src/entity/sql/TbUserPermissionWeb.entity';
import { TbUserPermission } from 'src/entity/sql/TbUserPermission.entity';
import { TmpBantinCvl } from 'src/entity/sql/TmpBantinCvl.entity';
import { TmpBantinHtm } from 'src/entity/sql/TmpBantinHtm.entity';
import { TtldBantinDvvlChitiet } from 'src/entity/sql/TtldBantinDvvlChitiet.entity';
import { TmpBaocao } from 'src/entity/sql/TmpBaocao.entity';
import { TtldDmMohinh } from 'src/entity/sql/TtldDmMohinh.entity';
import { TtldBantinchitiet } from 'src/entity/sql/TtldBantinchitiet.entity';
import { TtldBantinDvvl } from 'src/entity/sql/TtldBantinDvvl.entity';
import { TtldBangSolieu } from 'src/entity/sql/TtldBangSolieu.entity';
import { TtldDmNhomsolieu } from 'src/entity/sql/TtldDmNhomsolieu.entity';
import { TtldDmloaibantin } from 'src/entity/sql/TtldDmloaibantin.entity';
import { TtldDansoB1 } from 'src/entity/sql/TtldDansoB1.entity';
import { TtldDansoB2 } from 'src/entity/sql/TtldDansoB2.entity';
import { TtldDansoB3 } from 'src/entity/sql/TtldDansoB3.entity';
import { TtldDansoB4 } from 'src/entity/sql/TtldDansoB4.entity';
import { TtldDansoB5Dubao } from 'src/entity/sql/TtldDansoB5Dubao.entity';
import { TtldDansoB8 } from 'src/entity/sql/TtldDansoB8.entity';
import { TtldDansoB9Dubao } from 'src/entity/sql/TtldDansoB9Dubao.entity';
import { TtldDansoB10 } from 'src/entity/sql/TtldDansoB10.entity';
import { TtldDansoDubaoLd } from 'src/entity/sql/TtldDansoDubaoLd.entity';
import { TtldDansoTfr } from 'src/entity/sql/TtldDansoTfr.entity';
import { TblAppCtDanso } from 'src/entity/sql/TblAppCtDanso.entity';
import { TblAppCtktxh } from 'src/entity/sql/TblAppCtktxh.entity';
import { TblDmNhomtuoi } from 'src/entity/sql/TblDmNhomtuoi.entity';
import { TtldMau04Chitiet } from 'src/entity/sql/TtldMau04Chitiet.entity';
import { TtldMau04baocao } from 'src/entity/sql/TtldMau04baocao.entity';
import { TblTuyenDungXkld } from 'src/entity/sql/TblTuyenDungXkld.entity';
import { TblTuyendungN70Dk } from 'src/entity/sql/TblTuyendungN70Dk.entity';
import { TblTuyenDungN70Change } from 'src/entity/sql/TblTuyenDungN70Change.entity';
import { TblDKySgduv } from 'src/entity/sql/TblDKySgduv.entity';
import { TblUvDangkyVieclam } from 'src/entity/sql/TblUvDangkyVieclam.entity';
import { TblDmHinhThucThamGia } from 'src/entity/sql/TblDmHinhThucThamGia.entity';
import { Dmtinhmoi } from 'src/entity/sql/Dmtinhmoi.entity';
import { Dmxamoi } from 'src/entity/sql/Dmxamoi.entity';
@Injectable({ scope: Scope.REQUEST })
export class UnitOfWork {
  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
  ) {}

  private tbUsers: LinqRepository<TbUser>;
  TbUserRepo(): LinqRepository<TbUser> {
    return (
      this.tbUsers ||
      (this.tbUsers = new LinqRepository(this.dataSource, TbUser))
    );
  }
  private tbDKyDtn: LinqRepository<TblDKyDtn>;
  TbDKyDtnRepo(): LinqRepository<TblDKyDtn> {
    return (
      this.tbDKyDtn ||
      (this.tbDKyDtn = new LinqRepository(this.dataSource, TblDKyDtn))
    );
  }
  private TblDKyHocnghe: LinqRepository<TblDKyHocnghe>;
  TblDKyHocngheRepo(): LinqRepository<TblDKyHocnghe> {
    return (
      this.TblDKyHocnghe ||
      (this.TblDKyHocnghe = new LinqRepository(this.dataSource, TblDKyHocnghe))
    );
  }
  private tblDKySGD: LinqRepository<TblDKySgd>;
  TblDKySgdRepo(): LinqRepository<TblDKySgd> {
    return (
      this.tblDKySGD ||
      (this.tblDKySGD = new LinqRepository(this.dataSource, TblDKySgd))
    );
  }
  private tblDmHinhThucThamGia: LinqRepository<TblDmHinhThucThamGia>;
  TblDmHinhThucThamGiaRepo(): LinqRepository<TblDmHinhThucThamGia> {
    return (
      this.tblDmHinhThucThamGia ||
      (this.tblDmHinhThucThamGia = new LinqRepository(
        this.dataSource,
        TblDmHinhThucThamGia,
      ))
    );
  }
  private TblDKyXkld: LinqRepository<TblDKyXkld>;
  TblDKyXkldRepo(): LinqRepository<TblDKyXkld> {
    return (
      this.TblDKyXkld ||
      (this.TblDKyXkld = new LinqRepository(this.dataSource, TblDKyXkld))
    );
  }
  private TblDKySgduv: LinqRepository<TblDKySgduv>;
  TblDKySgduvRepo(): LinqRepository<TblDKySgduv> {
    return (
      this.TblDKySgduv ||
      (this.TblDKySgduv = new LinqRepository(this.dataSource, TblDKySgduv))
    );
  }
  private TblUvDangkyVieclam: LinqRepository<TblUvDangkyVieclam>;
  TblUvDangkyVieclamRepo(): LinqRepository<TblUvDangkyVieclam> {
    return (
      this.TblUvDangkyVieclam ||
      (this.TblUvDangkyVieclam = new LinqRepository(
        this.dataSource,
        TblUvDangkyVieclam,
      ))
    );
  }
  private tbHoSoUngVien: LinqRepository<TblHoSoUngVien>;
  TblHoSoUngVienRepo(): LinqRepository<TblHoSoUngVien> {
    return (
      this.tbHoSoUngVien ||
      (this.tbHoSoUngVien = new LinqRepository(this.dataSource, TblHoSoUngVien))
    );
  }
  // private tbteHoSoUngVien: LinqRepository<TbHosoungvien>;
  // TbHosoungvienRepo(): LinqRepository<TbHosoungvien> {
  //   return (
  //     this.tbteHoSoUngVien ||
  //     (this.tbteHoSoUngVien = new LinqRepository(
  //       this.dataSource,
  //       TbHosoungvien,
  //     ))
  //   );
  // }
  private tbNhaTuyenDung: LinqRepository<TblNhaTuyenDung>;
  TblNhaTuyenDungRepo(): LinqRepository<TblNhaTuyenDung> {
    return (
      this.tbNhaTuyenDung ||
      (this.tbNhaTuyenDung = new LinqRepository(
        this.dataSource,
        TblNhaTuyenDung,
      ))
    );
  }

  private tbDmnhanvien: LinqRepository<TblDmnhanvien>;
  TbtbDmnhanvienRepo(): LinqRepository<TblDmnhanvien> {
    return (
      this.tbDmnhanvien ||
      (this.tbDmnhanvien = new LinqRepository(this.dataSource, TblDmnhanvien))
    );
  }

  private tbUserGroup: LinqRepository<TbUserGroup>;
  TbUserGroupRepo(): LinqRepository<TbUserGroup> {
    return (
      this.tbUserGroup ||
      (this.tbUserGroup = new LinqRepository(this.dataSource, TbUserGroup))
    );
  }

  private tbMenuAdmin: LinqRepository<TbMenuAdmin>;
  TbMenuAdminRepo(): LinqRepository<TbMenuAdmin> {
    return (
      this.tbMenuAdmin ||
      (this.tbMenuAdmin = new LinqRepository(this.dataSource, TbMenuAdmin))
    );
  }

  private tbMenuApplication: LinqRepository<TbMenuApplication>;
  TbMenuApplicationRepo(): LinqRepository<TbMenuApplication> {
    return (
      this.tbMenuApplication ||
      (this.tbMenuApplication = new LinqRepository(
        this.dataSource,
        TbMenuApplication,
      ))
    );
  }

  private tbUserGroupApplication: LinqRepository<TbUserGroupApplication>;
  TbUserGroupApplicationRepo(): LinqRepository<TbUserGroupApplication> {
    return (
      this.tbUserGroupApplication ||
      (this.tbUserGroupApplication = new LinqRepository(
        this.dataSource,
        TbUserGroupApplication,
      ))
    );
  }

  private tbUserPermissionWeb: LinqRepository<TbUserPermissionWeb>;
  tbUserPermissionWebRepo(): LinqRepository<TbUserPermissionWeb> {
    return (
      this.tbUserPermissionWeb ||
      (this.tbUserPermissionWeb = new LinqRepository(
        this.dataSource,
        TbUserPermissionWeb,
      ))
    );
  }
  private tbUserPermission: LinqRepository<TbUserPermission>;
  tbUserPermissionRepo(): LinqRepository<TbUserPermission> {
    return (
      this.tbUserPermission ||
      (this.tbUserPermission = new LinqRepository(
        this.dataSource,
        TbUserPermission,
      ))
    );
  }

  //Danh muc
  private tbDmChucdanh: LinqRepository<TblDmChucDanh>;
  TbDmChucDanhRepo(): LinqRepository<TblDmChucDanh> {
    return (
      this.tbDmChucdanh ||
      (this.tbDmChucdanh = new LinqRepository(this.dataSource, TblDmChucDanh))
    );
  }

  private tbDmChuyenMon: LinqRepository<TblDmChuyenMon>;
  TbDmChuyenMonRepo(): LinqRepository<TblDmChuyenMon> {
    return (
      this.tbDmChuyenMon ||
      (this.tbDmChuyenMon = new LinqRepository(this.dataSource, TblDmChuyenMon))
    );
  }

  private tbDmDoiTuong: LinqRepository<TblDmDoiTuongChinhSach>;
  TbDmDoituongRepo(): LinqRepository<TblDmDoiTuongChinhSach> {
    return (
      this.tbDmDoiTuong ||
      (this.tbDmDoiTuong = new LinqRepository(
        this.dataSource,
        TblDmDoiTuongChinhSach,
      ))
    );
  }

  private tbDmTTTanTat: LinqRepository<TblDmTinhTrangTanTat>;
  TbDmTTTanTatRepo(): LinqRepository<TblDmTinhTrangTanTat> {
    return (
      this.tbDmTTTanTat ||
      (this.tbDmTTTanTat = new LinqRepository(
        this.dataSource,
        TblDmTinhTrangTanTat,
      ))
    );
  }

  private tbDmTgLamViec: LinqRepository<TblDmThoiGianLamViec>;
  TbDmTGLamViecRepo(): LinqRepository<TblDmThoiGianLamViec> {
    return (
      this.tbDmTgLamViec ||
      (this.tbDmTgLamViec = new LinqRepository(
        this.dataSource,
        TblDmThoiGianLamViec,
      ))
    );
  }

  private tbDmNganh: LinqRepository<TblDmNganh>;
  TbDmNganhRepo(): LinqRepository<TblDmNganh> {
    return (
      this.tbDmNganh ||
      (this.tbDmNganh = new LinqRepository(this.dataSource, TblDmNganh))
    );
  }

  private tbDmNhomNganh: LinqRepository<TblDmNhomNganh>;
  TbDmNhomNganhRepo(): LinqRepository<TblDmNhomNganh> {
    return (
      this.tbDmNhomNganh ||
      (this.tbDmNhomNganh = new LinqRepository(this.dataSource, TblDmNhomNganh))
    );
  }

  private tbDmNNKinhte: LinqRepository<TblDmNganhKinhTe>;
  TbDmNNKinhteRepo(): LinqRepository<TblDmNganhKinhTe> {
    return (
      this.tbDmNNKinhte ||
      (this.tbDmNNKinhte = new LinqRepository(
        this.dataSource,
        TblDmNganhKinhTe,
      ))
    );
  }
  private tbDmNDaotaoNghe: LinqRepository<TblDmNgheDaoTao>;
  TbDmNDaotaoNgheRepo(): LinqRepository<TblDmNgheDaoTao> {
    return (
      this.tbDmNDaotaoNghe ||
      (this.tbDmNDaotaoNghe = new LinqRepository(
        this.dataSource,
        TblDmNgheDaoTao,
      ))
    );
  }

  private tbDmBacHocDaotao: LinqRepository<TblDmBacMonDaoTao>;
  TbDmBacHocDaotaoRepo(): LinqRepository<TblDmBacMonDaoTao> {
    return (
      this.tbDmBacHocDaotao ||
      (this.tbDmBacHocDaotao = new LinqRepository(
        this.dataSource,
        TblDmBacMonDaoTao,
      ))
    );
  }
  private tbDmCapdoNghenghiep: LinqRepository<TblDmCapnghe>;
  TbDmCapdoNghenghiepRepo(): LinqRepository<TblDmCapnghe> {
    return (
      this.tbDmCapdoNghenghiep ||
      (this.tbDmCapdoNghenghiep = new LinqRepository(
        this.dataSource,
        TblDmCapnghe,
      ))
    );
  }

  private tbDmchuyennganh: LinqRepository<TblDmchuyennganh>;
  TbDmchuyennganhRepo(): LinqRepository<TblDmchuyennganh> {
    return (
      this.tbDmchuyennganh ||
      (this.tbDmchuyennganh = new LinqRepository(
        this.dataSource,
        TblDmchuyennganh,
      ))
    );
  }

  private tbDmNguonViecLam: LinqRepository<TblDmNguonViecLam>;
  TbDmNguonViecLamRepo(): LinqRepository<TblDmNguonViecLam> {
    return (
      this.tbDmNguonViecLam ||
      (this.tbDmNguonViecLam = new LinqRepository(
        this.dataSource,
        TblDmNguonViecLam,
      ))
    );
  }

  private tbDmNguonThuThap: LinqRepository<TblDmNguonThuThap>;
  TbDmNguonThuThapRepo(): LinqRepository<TblDmNguonThuThap> {
    return (
      this.tbDmNguonThuThap ||
      (this.tbDmNguonThuThap = new LinqRepository(
        this.dataSource,
        TblDmNguonThuThap,
      ))
    );
  }

  private tbDmDanToc: LinqRepository<TblDmDanToc>;
  TbDmDanTocRepo(): LinqRepository<TblDmDanToc> {
    return (
      this.tbDmDanToc ||
      (this.tbDmDanToc = new LinqRepository(this.dataSource, TblDmDanToc))
    );
  }

  private tbDmKhuVuc: LinqRepository<TblDmKhuVuc>;
  TbDmKhuVucRepo(): LinqRepository<TblDmKhuVuc> {
    return (
      this.tbDmKhuVuc ||
      (this.tbDmKhuVuc = new LinqRepository(this.dataSource, TblDmKhuVuc))
    );
  }

  private tbDmVung: LinqRepository<TblDmVung>;
  TbDmVungRepo(): LinqRepository<TblDmVung> {
    return (
      this.tbDmVung ||
      (this.tbDmVung = new LinqRepository(this.dataSource, TblDmVung))
    );
  }

  private tbDmLoaihongheo: LinqRepository<TblDmLoaihongheo>;
  TbDmLoaihongheoRepo(): LinqRepository<TblDmLoaihongheo> {
    return (
      this.tbDmLoaihongheo ||
      (this.tbDmLoaihongheo = new LinqRepository(
        this.dataSource,
        TblDmLoaihongheo,
      ))
    );
  }

  private tbDmBiendong: LinqRepository<TblDmBiendong>;
  TbDmBiendongRepo(): LinqRepository<TblDmBiendong> {
    return (
      this.tbDmBiendong ||
      (this.tbDmBiendong = new LinqRepository(this.dataSource, TblDmBiendong))
    );
  }

  private tbDmHogiadinhBd: LinqRepository<TblDmHogiadinhBd>;
  TbDmHogiadinhBdRepo(): LinqRepository<TblDmHogiadinhBd> {
    return (
      this.tbDmHogiadinhBd ||
      (this.tbDmHogiadinhBd = new LinqRepository(
        this.dataSource,
        TblDmHogiadinhBd,
      ))
    );
  }

  private tbDmQuanhechuho: LinqRepository<TblDmQuanhechuho>;
  TbDmQuanhechuhoRepo(): LinqRepository<TblDmQuanhechuho> {
    return (
      this.tbDmQuanhechuho ||
      (this.tbDmQuanhechuho = new LinqRepository(
        this.dataSource,
        TblDmQuanhechuho,
      ))
    );
  }

  private tbDmCaphoc: LinqRepository<TblDmCaphoc>;
  TbDmCaphocRepo(): LinqRepository<TblDmCaphoc> {
    return (
      this.tbDmCaphoc ||
      (this.tbDmCaphoc = new LinqRepository(this.dataSource, TblDmCaphoc))
    );
  }

  private tbStatusVieclam: LinqRepository<TblDmStatusViecLam>;
  TbStatusVieclamRepo(): LinqRepository<TblDmStatusViecLam> {
    return (
      this.tbStatusVieclam ||
      (this.tbStatusVieclam = new LinqRepository(
        this.dataSource,
        TblDmStatusViecLam,
      ))
    );
  }

  private tbStatusDg: LinqRepository<TblDmStatusDg>;
  TbStatusDgRepo(): LinqRepository<TblDmStatusDg> {
    return (
      this.tbStatusDg ||
      (this.tbStatusDg = new LinqRepository(this.dataSource, TblDmStatusDg))
    );
  }

  private tbLoaiVieclam: LinqRepository<TblDmLoaiViecLam>;
  TbLoaiVieclamRepo(): LinqRepository<TblDmLoaiViecLam> {
    return (
      this.tbLoaiVieclam ||
      (this.tbLoaiVieclam = new LinqRepository(
        this.dataSource,
        TblDmLoaiViecLam,
      ))
    );
  }

  private tbLamcong: LinqRepository<TblDmLamcong>;
  TbLamcongRepo(): LinqRepository<TblDmLamcong> {
    return (
      this.tbLamcong ||
      (this.tbLamcong = new LinqRepository(this.dataSource, TblDmLamcong))
    );
  }

  private tbHuongTroCap: LinqRepository<TblDmHuongtrocap>;
  TbHuongTroCapRepo(): LinqRepository<TblDmHuongtrocap> {
    return (
      this.tbHuongTroCap ||
      (this.tbHuongTroCap = new LinqRepository(
        this.dataSource,
        TblDmHuongtrocap,
      ))
    );
  }

  private tbDmTongiao: LinqRepository<TblDmTongiao>;
  TbDmTongiaoRepo(): LinqRepository<TblDmTongiao> {
    return (
      this.tbDmTongiao ||
      (this.tbDmTongiao = new LinqRepository(this.dataSource, TblDmTongiao))
    );
  }

  private tbDmQuocGia: LinqRepository<TblDmQuocGia>;
  TbDmQuocGiaRepo(): LinqRepository<TblDmQuocGia> {
    return (
      this.tbDmQuocGia ||
      (this.tbDmQuocGia = new LinqRepository(this.dataSource, TblDmQuocGia))
    );
  }

  private tbDmTinh: LinqRepository<TblDmTinh>;
  TbDmTinhRepo(): LinqRepository<TblDmTinh> {
    return (
      this.tbDmTinh ||
      (this.tbDmTinh = new LinqRepository(this.dataSource, TblDmTinh))
    );
  }

  private Dmtinhmoi: LinqRepository<Dmtinhmoi>;
  DmtinhmoiRepo(): LinqRepository<Dmtinhmoi> {
    return (
      this.Dmtinhmoi ||
      (this.Dmtinhmoi = new LinqRepository(this.dataSource, Dmtinhmoi))
    );
  }

  private Dmxamoi: LinqRepository<Dmxamoi>;
  DmxamoiRepo(): LinqRepository<Dmxamoi> {
    return (
      this.Dmxamoi ||
      (this.Dmxamoi = new LinqRepository(this.dataSource, Dmxamoi))
    );
  }

  private tbDmHuyen: LinqRepository<TblDmHuyen>;
  TbDmHuyenRepo(): LinqRepository<TblDmHuyen> {
    return (
      this.tbDmHuyen ||
      (this.tbDmHuyen = new LinqRepository(this.dataSource, TblDmHuyen))
    );
  }

  private tbDmXa: LinqRepository<TblDmXa>;
  TbDmXaRepo(): LinqRepository<TblDmXa> {
    return (
      this.tbDmXa ||
      (this.tbDmXa = new LinqRepository(this.dataSource, TblDmXa))
    );
  }

  private tbDmTDVanhoa: LinqRepository<TblDmTrinhDoHocVanDtn>;
  TbDmTDVanhoaRepo(): LinqRepository<TblDmTrinhDoHocVanDtn> {
    return (
      this.tbDmTDVanhoa ||
      (this.tbDmTDVanhoa = new LinqRepository(
        this.dataSource,
        TblDmTrinhDoHocVanDtn,
      ))
    );
  }
  private TblDmGioiTinh: LinqRepository<TblDmGioiTinh>;
  TblDmGioiTinhRepo(): LinqRepository<TblDmGioiTinh> {
    return (
      this.TblDmGioiTinh ||
      (this.TblDmGioiTinh = new LinqRepository(this.dataSource, TblDmGioiTinh))
    );
  }
  private TblDmTrangThaiTrungTuyen: LinqRepository<TblDmTrangThaiTrungTuyen>;
  TblDmTrangThaiTrungTuyenRepo(): LinqRepository<TblDmTrangThaiTrungTuyen> {
    return (
      this.TblDmTrangThaiTrungTuyen ||
      (this.TblDmTrangThaiTrungTuyen = new LinqRepository(
        this.dataSource,
        TblDmTrangThaiTrungTuyen,
      ))
    );
  }
  private TblDmKhaNangTaiChinh: LinqRepository<TblDmKhaNangTaiChinh>;
  TblDmKhaNangTaiChinhRepo(): LinqRepository<TblDmKhaNangTaiChinh> {
    return (
      this.TblDmKhaNangTaiChinh ||
      (this.TblDmKhaNangTaiChinh = new LinqRepository(
        this.dataSource,
        TblDmKhaNangTaiChinh,
      ))
    );
  }

  private tbDmTDHocvan: LinqRepository<TblDmTrinhDoHocVan>;
  TbDmTDHocvanRepo(): LinqRepository<TblDmTrinhDoHocVan> {
    return (
      this.tbDmTDHocvan ||
      (this.tbDmTDHocvan = new LinqRepository(
        this.dataSource,
        TblDmTrinhDoHocVan,
      ))
    );
  }

  private tbDmTDTinhoc: LinqRepository<TblDmTrinhDoTinHoc>;
  TbDmTDTinhocRepo(): LinqRepository<TblDmTrinhDoTinHoc> {
    return (
      this.tbDmTDTinhoc ||
      (this.tbDmTDTinhoc = new LinqRepository(
        this.dataSource,
        TblDmTrinhDoTinHoc,
      ))
    );
  }

  private tbDmTrinhDoNgoaiNgu: LinqRepository<TblDmTrinhDoNgoaiNgu>;
  TbDmTrinhDoNgoaiNguRepo(): LinqRepository<TblDmTrinhDoNgoaiNgu> {
    return (
      this.tbDmTrinhDoNgoaiNgu ||
      (this.tbDmTrinhDoNgoaiNgu = new LinqRepository(
        this.dataSource,
        TblDmTrinhDoNgoaiNgu,
      ))
    );
  }

  private TblDmYeuCauGioiTinh: LinqRepository<TblDmYeuCauGioiTinh>;
  TblDmYeuCauGioiTinhRepo(): LinqRepository<TblDmYeuCauGioiTinh> {
    return (
      this.TblDmYeuCauGioiTinh ||
      (this.TblDmYeuCauGioiTinh = new LinqRepository(
        this.dataSource,
        TblDmYeuCauGioiTinh,
      ))
    );
  }

  private tbDmHinhThucDaoTao: LinqRepository<TblDmHinhThucDaoTao>;
  TbDmHinhThucDaoTaoRepo(): LinqRepository<TblDmHinhThucDaoTao> {
    return (
      this.tbDmHinhThucDaoTao ||
      (this.tbDmHinhThucDaoTao = new LinqRepository(
        this.dataSource,
        TblDmHinhThucDaoTao,
      ))
    );
  }

  private tbDmHinhThucDoanhNghiep: LinqRepository<TblDmHinhThucDoanhNghiep>;
  TbDmHinhThucDoanhNghiepRepo(): LinqRepository<TblDmHinhThucDoanhNghiep> {
    return (
      this.tbDmHinhThucDoanhNghiep ||
      (this.tbDmHinhThucDoanhNghiep = new LinqRepository(
        this.dataSource,
        TblDmHinhThucDoanhNghiep,
      ))
    );
  }

  private tbDmLoaiHinhDoanhNghiep: LinqRepository<TblDmLoaiHinhDoanhNghiep>;
  TbDmLoaiHinhDoanhNghiepRepo(): LinqRepository<TblDmLoaiHinhDoanhNghiep> {
    return (
      this.tbDmLoaiHinhDoanhNghiep ||
      (this.tbDmLoaiHinhDoanhNghiep = new LinqRepository(
        this.dataSource,
        TblDmLoaiHinhDoanhNghiep,
      ))
    );
  }
  // noi dang ky hoc nghe
  private TblDmNoiDaotao: LinqRepository<TblDmNoiDaotao>;
  TblDmNoiDaotaoRepo(): LinqRepository<TblDmNoiDaotao> {
    return (
      this.TblDmNoiDaotao ||
      (this.TblDmNoiDaotao = new LinqRepository(
        this.dataSource,
        TblDmNoiDaotao,
      ))
    );
  }
  private tbDmNganhHoc: LinqRepository<TblDmNganhHoc>;
  TbDmNganhHocRepo(): LinqRepository<TblDmNganhHoc> {
    return (
      this.tbDmNganhHoc ||
      (this.tbDmNganhHoc = new LinqRepository(this.dataSource, TblDmNganhHoc))
    );
  }
  //Thon buon
  private tbDmThon: LinqRepository<TblDmThon>;
  TbDmThonRepo(): LinqRepository<TblDmThon> {
    return (
      this.tbDmThon ||
      (this.tbDmThon = new LinqRepository(this.dataSource, TblDmThon))
    );
  }
  //Danh sach don vi
  private tbAppDonvi: LinqRepository<TblAppDonvi>;
  TbAppDonviRepo(): LinqRepository<TblAppDonvi> {
    return (
      this.tbAppDonvi ||
      (this.tbAppDonvi = new LinqRepository(this.dataSource, TblAppDonvi))
    );
  }
  // Danh muc dung chung
  // 1. Kỹ năng nghề nghiệp
  private tbDmkynang: LinqRepository<TblDmkynang>;
  TbDmkynangRepo(): LinqRepository<TblDmkynang> {
    return (
      this.tbDmkynang ||
      (this.tbDmkynang = new LinqRepository(this.dataSource, TblDmkynang))
    );
  }
  // 2. Điều kiện làm việc
  private tbDkLamviec: LinqRepository<TblDkLamviec>;
  TbDkLamviecRepo(): LinqRepository<TblDkLamviec> {
    return (
      this.tbDkLamviec ||
      (this.tbDkLamviec = new LinqRepository(this.dataSource, TblDkLamviec))
    );
  }
  // 3. Kinh nghiệm làm việc
  private tbDmkinhnghiem: LinqRepository<TblDmkinhnghiem>;
  TbDmkinhnghiemRepo(): LinqRepository<TblDmkinhnghiem> {
    return (
      this.tbDmkinhnghiem ||
      (this.tbDmkinhnghiem = new LinqRepository(
        this.dataSource,
        TblDmkinhnghiem,
      ))
    );
  }
  // 4. Phuc loi xa hoi
  private tbDmPhucloi: LinqRepository<TblDmPhucloi>;
  TbDmPhucloiRepo(): LinqRepository<TblDmPhucloi> {
    return (
      this.tbDmPhucloi ||
      (this.tbDmPhucloi = new LinqRepository(this.dataSource, TblDmPhucloi))
    );
  }
  // 5.Hình thức làm việc
  private tbDmHinhthucLamviec: LinqRepository<TblDmHinhthucLamviec>;
  TbDmHinhthucLamviecRepo(): LinqRepository<TblDmHinhthucLamviec> {
    return (
      this.tbDmHinhthucLamviec ||
      (this.tbDmHinhthucLamviec = new LinqRepository(
        this.dataSource,
        TblDmHinhthucLamviec,
      ))
    );
  }
  private TblDmTinhThanh: LinqRepository<TblDmTinhThanh>;
  TblDmTinhThanhRepo(): LinqRepository<TblDmTinhThanh> {
    return (
      this.TblDmTinhThanh ||
      (this.TblDmTinhThanh = new LinqRepository(
        this.dataSource,
        TblDmTinhThanh,
      ))
    );
  }
  // 6. Mục đích làm việc
  private tbDmMucdichLamviec: LinqRepository<TblDmMucdichLamviec>;
  TbDmMucdichLamviecRepo(): LinqRepository<TblDmMucdichLamviec> {
    return (
      this.tbDmMucdichLamviec ||
      (this.tbDmMucdichLamviec = new LinqRepository(
        this.dataSource,
        TblDmMucdichLamviec,
      ))
    );
  }
  // 7. Hình thức tuyển dụng
  private tbDmHinhthuctuyendung: LinqRepository<TblDmHinhthuctuyendung>;
  TbDmHinhthuctuyendungRepo(): LinqRepository<TblDmHinhthuctuyendung> {
    return (
      this.tbDmHinhthuctuyendung ||
      (this.tbDmHinhthuctuyendung = new LinqRepository(
        this.dataSource,
        TblDmHinhthuctuyendung,
      ))
    );
  }
  // 8. Loại hợp đồng lao động
  private tbDmLoaihdld: LinqRepository<TblDmLoaihdld>;
  TbDmLoaihdldRepo(): LinqRepository<TblDmLoaihdld> {
    return (
      this.tbDmLoaihdld ||
      (this.tbDmLoaihdld = new LinqRepository(this.dataSource, TblDmLoaihdld))
    );
  }
  // 11. Mức lương làm việc
  private tbDmMucLuong: LinqRepository<TblDmMucLuong>;
  TbDmMucLuongRepo(): LinqRepository<TblDmMucLuong> {
    return (
      this.tbDmMucLuong ||
      (this.tbDmMucLuong = new LinqRepository(this.dataSource, TblDmMucLuong))
    );
  }
  // 12. Ca làm việc
  private tbDmCaLamViec: LinqRepository<TblDmCaLamViec>;
  TbDmCaLamViecRepo(): LinqRepository<TblDmCaLamViec> {
    return (
      this.tbDmCaLamViec ||
      (this.tbDmCaLamViec = new LinqRepository(this.dataSource, TblDmCaLamViec))
    );
  }
  // 13. Danh sách phòng ban
  private tbPhongban: LinqRepository<TblPhongban>;
  TbPhongbanRepo(): LinqRepository<TblPhongban> {
    return (
      this.tbPhongban ||
      (this.tbPhongban = new LinqRepository(this.dataSource, TblPhongban))
    );
  }
  // 15. Vị thế việc làm
  private tbDmVithevieclam: LinqRepository<TblDmVithevieclam>;
  TbDmVithevieclamRepo(): LinqRepository<TblDmVithevieclam> {
    return (
      this.tbDmVithevieclam ||
      (this.tbDmVithevieclam = new LinqRepository(
        this.dataSource,
        TblDmVithevieclam,
      ))
    );
  }
  // 16. Loai hinh noi lam viec
  private tbDmLoaiHinhNoilamviec: LinqRepository<TblDmLoaiHinhNoilamviec>;
  TbDmLoaiHinhNoilamviecRepo(): LinqRepository<TblDmLoaiHinhNoilamviec> {
    return (
      this.tbDmLoaiHinhNoilamviec ||
      (this.tbDmLoaiHinhNoilamviec = new LinqRepository(
        this.dataSource,
        TblDmLoaiHinhNoilamviec,
      ))
    );
  }
  // 17. Loại thất nghiệp
  private tbDmLoaiThatnghiep: LinqRepository<TblDmLoaiThatnghiep>;
  TbDmLoaiThatnghiepRepo(): LinqRepository<TblDmLoaiThatnghiep> {
    return (
      this.tbDmLoaiThatnghiep ||
      (this.tbDmLoaiThatnghiep = new LinqRepository(
        this.dataSource,
        TblDmLoaiThatnghiep,
      ))
    );
  }
  // 18. Thời gian thất nghiệp
  private tbDmTgThatnghiep: LinqRepository<TblDmTgThatnghiep>;
  TbDmTgThatnghiepRepo(): LinqRepository<TblDmTgThatnghiep> {
    return (
      this.tbDmTgThatnghiep ||
      (this.tbDmTgThatnghiep = new LinqRepository(
        this.dataSource,
        TblDmTgThatnghiep,
      ))
    );
  }
  // 19. Loại hình bảo hiểm
  private tbDmLoaiBh: LinqRepository<TblDmLoaiBh>;
  TbDmLoaiBhRepo(): LinqRepository<TblDmLoaiBh> {
    return (
      this.tbDmLoaiBh ||
      (this.tbDmLoaiBh = new LinqRepository(this.dataSource, TblDmLoaiBh))
    );
  }
  // 20. Học hàm học vị
  private tbDmhocvi: LinqRepository<TblDmhocvi>;
  TbDmhocviRepo(): LinqRepository<TblDmhocvi> {
    return (
      this.tbDmhocvi ||
      (this.tbDmhocvi = new LinqRepository(this.dataSource, TblDmhocvi))
    );
  }
  // 21. Quy mô lao động
  private tbDmQuymoLd: LinqRepository<TblDmQuymoLd>;
  TbDmQuymoLdRepo(): LinqRepository<TblDmQuymoLd> {
    return (
      this.tbDmQuymoLd ||
      (this.tbDmQuymoLd = new LinqRepository(this.dataSource, TblDmQuymoLd))
    );
  }
  // 22. Phân cấp duyệt hồ sơ
  private tbDmCapduyet: LinqRepository<TblDmCapduyet>;
  TbDmCapduyetRepo(): LinqRepository<TblDmCapduyet> {
    return (
      this.tbDmCapduyet ||
      (this.tbDmCapduyet = new LinqRepository(this.dataSource, TblDmCapduyet))
    );
  }

  // Thu thập thông tin
  // Danh sách người lao động
  private TbDSNLD: LinqRepository<TblMau03Tt11>;
  TbDSNLDRepo(): LinqRepository<TblMau03Tt11> {
    return (
      this.TbDSNLD ||
      (this.TbDSNLD = new LinqRepository(this.dataSource, TblMau03Tt11))
    );
  }

  // Danh sách hộ gia đình
  private tbDmHogiadinh: LinqRepository<TblDmHogiadinh>;
  TbDmHogiadinhRepo(): LinqRepository<TblDmHogiadinh> {
    return (
      this.tbDmHogiadinh ||
      (this.tbDmHogiadinh = new LinqRepository(this.dataSource, TblDmHogiadinh))
    );
  }
  // Thành viên hộ gia đình
  private tbDmThanhvienGd: LinqRepository<TblDmThanhvienGd>;
  TbDmThanhvienGdRepo(): LinqRepository<TblDmThanhvienGd> {
    return (
      this.tbDmThanhvienGd ||
      (this.tbDmThanhvienGd = new LinqRepository(
        this.dataSource,
        TblDmThanhvienGd,
      ))
    );
  }
  // người tìm việc M02TT11
  private tbMau02Tt11: LinqRepository<TblMau02Tt11>;
  TbMau02Tt11Repo(): LinqRepository<TblMau02Tt11> {
    return (
      this.tbMau02Tt11 ||
      (this.tbMau02Tt11 = new LinqRepository(this.dataSource, TblMau02Tt11))
    );
  }
  // GT Cung ứng LĐ (M3a/PLI)
  private tbMau03Apli: LinqRepository<TblMau03Apli>;
  TbMau03ApliRepo(): LinqRepository<TblMau03Apli> {
    return (
      this.tbMau03Apli ||
      (this.tbMau03Apli = new LinqRepository(this.dataSource, TblMau03Apli))
    );
  }
  // M03Pli doanh nghiep
  private tbMau03Pli: LinqRepository<TblMau03Pli>;
  TbMau03PliRepo(): LinqRepository<TblMau03Pli> {
    return (
      this.tbMau03Pli ||
      (this.tbMau03Pli = new LinqRepository(this.dataSource, TblMau03Pli))
    );
  }
  // TmpGroupFamily
  private tmpGroupFamily: LinqRepository<TmpGroupFamily>;
  tmpGroupFamilyRepo(): LinqRepository<TmpGroupFamily> {
    return (
      this.tmpGroupFamily ||
      (this.tmpGroupFamily = new LinqRepository(
        this.dataSource,
        TmpGroupFamily,
      ))
    );
  }
  // TmpFamily
  private TmpFamily: LinqRepository<TmpFamily>;
  tmpFamilyRepo(): LinqRepository<TmpFamily> {
    return (
      this.TmpFamily ||
      (this.TmpFamily = new LinqRepository(this.dataSource, TmpFamily))
    );
  }
  // TmpFamily
  private TmpDmHogiadinhInfo: LinqRepository<TblDmHogiadinhInfo>;
  tblDmHogiadinhInfoRepo(): LinqRepository<TblDmHogiadinhInfo> {
    return (
      this.TmpDmHogiadinhInfo ||
      (this.TmpDmHogiadinhInfo = new LinqRepository(
        this.dataSource,
        TblDmHogiadinhInfo,
      ))
    );
  }
  // Lao dong nuoc ngoai
  private TbLdnnMau03: LinqRepository<TtldMau03Ldnn>;
  TbLdnnMau03Repo(): LinqRepository<TtldMau03Ldnn> {
    return (
      this.TbLdnnMau03 ||
      (this.TbLdnnMau03 = new LinqRepository(this.dataSource, TtldMau03Ldnn))
    );
  }
  // Lao dong nuoc ngoai
  private TbDmTinhTrangViecLam: LinqRepository<TblDmTinhTrangViecLam>;
  TbDmTinhTrangViecLamRepo(): LinqRepository<TblDmTinhTrangViecLam> {
    return (
      this.TbDmTinhTrangViecLam ||
      (this.TbDmTinhTrangViecLam = new LinqRepository(
        this.dataSource,
        TblDmTinhTrangViecLam,
      ))
    );
  }

  // Nhan su NTD
  private TblDaidienNtd: LinqRepository<TblDaidienNtd>;
  TblDaidienNtdRepo(): LinqRepository<TblDaidienNtd> {
    return (
      this.TblDaidienNtd ||
      (this.TblDaidienNtd = new LinqRepository(this.dataSource, TblDaidienNtd))
    );
  }

  // BIen dong
  private TbM28Biendong: LinqRepository<TblM28Biendong>;
  TbM28BiendongRepo(): LinqRepository<TblM28Biendong> {
    return (
      this.TbM28Biendong ||
      (this.TbM28Biendong = new LinqRepository(this.dataSource, TblM28Biendong))
    );
  }
  private TbM28BiendongChitiet: LinqRepository<TblM28info>;
  TbM28BiendongChitietRepo(): LinqRepository<TblM28info> {
    return (
      this.TbM28BiendongChitiet ||
      (this.TbM28BiendongChitiet = new LinqRepository(
        this.dataSource,
        TblM28info,
      ))
    );
  }
  // Ly do Nghi viec
  private TbDmLydoNghiviec: LinqRepository<TblDmLydoNghiviec>;
  TbDmLydoNghiviecRepo(): LinqRepository<TblDmLydoNghiviec> {
    return (
      this.TbDmLydoNghiviec ||
      (this.TbDmLydoNghiviec = new LinqRepository(
        this.dataSource,
        TblDmLydoNghiviec,
      ))
    );
  }
  // Nguyen Nhan That Nghiep
  private TbDmNguyenNhanThatNghiep: LinqRepository<TblDmNguyenNhanThatNghiep>;
  TbDmNguyenNhanThatNghiepRepo(): LinqRepository<TblDmNguyenNhanThatNghiep> {
    return (
      this.TbDmNguyenNhanThatNghiep ||
      (this.TbDmNguyenNhanThatNghiep = new LinqRepository(
        this.dataSource,
        TblDmNguyenNhanThatNghiep,
      ))
    );
  }
  // Bac dao tao cap 2
  private TbDmBacDaoTaoC2: LinqRepository<TblDmBacDaoTaoC2>;
  TbDmBacDaoTaoC2Repo(): LinqRepository<TblDmBacDaoTaoC2> {
    return (
      this.TbDmBacDaoTaoC2 ||
      (this.TbDmBacDaoTaoC2 = new LinqRepository(
        this.dataSource,
        TblDmBacDaoTaoC2,
      ))
    );
  }
  // Nghe cong viec
  private TblDmNgheXkld: LinqRepository<TblDmNgheXkld>;
  TblDmNgheXkldRepo(): LinqRepository<TblDmNgheXkld> {
    return (
      this.TblDmNgheXkld ||
      (this.TblDmNgheXkld = new LinqRepository(this.dataSource, TblDmNgheXkld))
    );
  }
  // M 01 PLI ND 23
  private TblM01Plind23: LinqRepository<TblM01Plind23>;
  TblM01Plind23Repo(): LinqRepository<TblM01Plind23> {
    return (
      this.TblM01Plind23 ||
      (this.TblM01Plind23 = new LinqRepository(this.dataSource, TblM01Plind23))
    );
  }
  private TblM01Plikn: LinqRepository<TblM01Plikn>;
  TblM01PliknRepo(): LinqRepository<TblM01Plikn> {
    return (
      this.TblM01Plikn ||
      (this.TblM01Plikn = new LinqRepository(this.dataSource, TblM01Plikn))
    );
  }
  // Mau 02 Pli
  private TblMau02Pli: LinqRepository<TblMau02Pli>;
  TblMau02PliRepo(): LinqRepository<TblMau02Pli> {
    return (
      this.TblMau02Pli ||
      (this.TblMau02Pli = new LinqRepository(this.dataSource, TblMau02Pli))
    );
  }
  // Mau 02 Pli
  private TblM01aPli: LinqRepository<TblM01aPli>;
  TblM01aPliRepo(): LinqRepository<TblM01aPli> {
    return (
      this.TblM01aPli ||
      (this.TblM01aPli = new LinqRepository(this.dataSource, TblM01aPli))
    );
  }
  // So Cung Mau01 Tt11
  private TtldMau01cung: LinqRepository<TtldMau01cung>;
  TtldMau01cungRepo(): LinqRepository<TtldMau01cung> {
    return (
      this.TtldMau01cung ||
      (this.TtldMau01cung = new LinqRepository(this.dataSource, TtldMau01cung))
    );
  }
  // Theo doi M28 Tai nan Ld
  private TblM28TainanLd: LinqRepository<TblM28TainanLd>;
  TblM28TainanLdRepo(): LinqRepository<TblM28TainanLd> {
    return (
      this.TblM28TainanLd ||
      (this.TblM28TainanLd = new LinqRepository(
        this.dataSource,
        TblM28TainanLd,
      ))
    );
  }
  // TblDmNgoaiNguDaoTao
  private DmNgoaiNguDaoTao: LinqRepository<TblDmNgoaiNguDaoTao>;
  DmNgoaiNguDaoTaoRepo(): LinqRepository<TblDmNgoaiNguDaoTao> {
    return (
      this.DmNgoaiNguDaoTao ||
      (this.DmNgoaiNguDaoTao = new LinqRepository(
        this.dataSource,
        TblDmNgoaiNguDaoTao,
      ))
    );
  }
  private TblDmTrangThai: LinqRepository<TblDmTrangThai>;
  TblDmTrangThaiRepo(): LinqRepository<TblDmTrangThai> {
    return (
      this.TblDmTrangThai ||
      (this.TblDmTrangThai = new LinqRepository(
        this.dataSource,
        TblDmTrangThai,
      ))
    );
  }
  private TblTrangthaiDangky: LinqRepository<TblTrangthaiDangky>;
  TblTrangthaiDangkyRepo(): LinqRepository<TblTrangthaiDangky> {
    return (
      this.TblTrangthaiDangky ||
      (this.TblTrangthaiDangky = new LinqRepository(
        this.dataSource,
        TblTrangthaiDangky,
      ))
    );
  }
  private TblDmTtHoChieu: LinqRepository<TblDmTtHoChieu>;
  TblDmTtHoChieuRepo(): LinqRepository<TblDmTtHoChieu> {
    return (
      this.TblDmTtHoChieu ||
      (this.TblDmTtHoChieu = new LinqRepository(
        this.dataSource,
        TblDmTtHoChieu,
      ))
    );
  }
  private TblDmTtHonNhan: LinqRepository<TblDmTtHonNhan>;
  TblDmTtHonNhanRepo(): LinqRepository<TblDmTtHonNhan> {
    return (
      this.TblDmTtHonNhan ||
      (this.TblDmTtHonNhan = new LinqRepository(
        this.dataSource,
        TblDmTtHonNhan,
      ))
    );
  }
  private TblDmTtHoSo: LinqRepository<TblDmTtHoSo>;
  TblDmTtHoSoRepo(): LinqRepository<TblDmTtHoSo> {
    return (
      this.TblDmTtHoSo ||
      (this.TblDmTtHoSo = new LinqRepository(this.dataSource, TblDmTtHoSo))
    );
  }
  private TblDmTtkqpv: LinqRepository<TblDmTtkqpv>;
  TblDmTtkqpvRepo(): LinqRepository<TblDmTtkqpv> {
    return (
      this.TblDmTtkqpv ||
      (this.TblDmTtkqpv = new LinqRepository(this.dataSource, TblDmTtkqpv))
    );
  }
  // TblMau02Kn
  private TblMau02Kn: LinqRepository<TblMau02Kn>;
  TblMau02KnRepo(): LinqRepository<TblMau02Kn> {
    return (
      this.TblMau02Kn ||
      (this.TblMau02Kn = new LinqRepository(this.dataSource, TblMau02Kn))
    );
  }
  // TblMau02Kn
  private DmBacDaoTaoC3: LinqRepository<TblDmBacDaoTaoC3>;
  DmBacDaoTaoC3Repo(): LinqRepository<TblDmBacDaoTaoC3> {
    return (
      this.DmBacDaoTaoC3 ||
      (this.DmBacDaoTaoC3 = new LinqRepository(
        this.dataSource,
        TblDmBacDaoTaoC3,
      ))
    );
  }
  // TblTuyenDung
  private TblTuyenDung: LinqRepository<TblTuyenDung>;
  TblTuyenDungRepo(): LinqRepository<TblTuyenDung> {
    return (
      this.TblTuyenDung ||
      (this.TblTuyenDung = new LinqRepository(this.dataSource, TblTuyenDung))
    );
  }
  // TblDmTainanTt
  private TainanTt: LinqRepository<TblDmTainanTt>;
  TainanTtRepo(): LinqRepository<TblDmTainanTt> {
    return (
      this.TainanTt ||
      (this.TainanTt = new LinqRepository(this.dataSource, TblDmTainanTt))
    );
  }
  // TblDmTainanTt
  private KhuCongNghiep: LinqRepository<TblDmKhuCongNghiep>;
  KhuCongNghiepRepo(): LinqRepository<TblDmKhuCongNghiep> {
    return (
      this.KhuCongNghiep ||
      (this.KhuCongNghiep = new LinqRepository(
        this.dataSource,
        TblDmKhuCongNghiep,
      ))
    );
  }
  // BhtnVeTinh
  private BhtnVeTinh: LinqRepository<BhtnVeTinh>;
  BhtnVeTinhRepo(): LinqRepository<BhtnVeTinh> {
    return (
      this.BhtnVeTinh ||
      (this.BhtnVeTinh = new LinqRepository(this.dataSource, BhtnVeTinh))
    );
  }
  // BhtnKhoadaotao
  private BhtnKhoadaotao: LinqRepository<BhtnKhoadaotao>;
  BhtnKhoadaotaoRepo(): LinqRepository<BhtnKhoadaotao> {
    return (
      this.BhtnKhoadaotao ||
      (this.BhtnKhoadaotao = new LinqRepository(this.dataSource, BhtnKhoadaotao))
    );
  }
  // TblDmTainanTt
  private ThoiGianHoatDong: LinqRepository<TblDmThoiGianHoatDong>;
  ThoiGianHoatDongRepo(): LinqRepository<TblDmThoiGianHoatDong> {
    return (
      this.ThoiGianHoatDong ||
      (this.ThoiGianHoatDong = new LinqRepository(
        this.dataSource,
        TblDmThoiGianHoatDong,
      ))
    );
  }
  // TblM04Plin23
  private TblM04Plin23: LinqRepository<TblM04Plin23>;
  TblM04Plin23Repo(): LinqRepository<TblM04Plin23> {
    return (
      this.TblM04Plin23 ||
      (this.TblM04Plin23 = new LinqRepository(this.dataSource, TblM04Plin23))
    );
  }
  // Bao cao hoat dong
  private TblM05Plin23: LinqRepository<TblM05Plin23>;
  TblM05Plin23Repo(): LinqRepository<TblM05Plin23> {
    return (
      this.TblM05Plin23 ||
      (this.TblM05Plin23 = new LinqRepository(this.dataSource, TblM05Plin23))
    );
  }
  private TblM05solieu: LinqRepository<TblM05solieu>;
  TblM05solieuRepo(): LinqRepository<TblM05solieu> {
    return (
      this.TblM05solieu ||
      (this.TblM05solieu = new LinqRepository(this.dataSource, TblM05solieu))
    );
  }
  private TblM05Info: LinqRepository<TblM05Info>;
  TblM05InfoRepo(): LinqRepository<TblM05Info> {
    return (
      this.TblM05Info ||
      (this.TblM05Info = new LinqRepository(this.dataSource, TblM05Info))
    );
  }

  // mAU 01 TT 11
  private TblMau01Tt11: LinqRepository<TblMau01Tt11>;
  TblMau01Tt11Repo(): LinqRepository<TblMau01Tt11> {
    return (
      this.TblMau01Tt11 ||
      (this.TblMau01Tt11 = new LinqRepository(this.dataSource, TblMau01Tt11))
    );
  }
  // Ttld Mau 02 cau TT 01
  private TtldMau02cau: LinqRepository<TtldMau02cau>;
  TtldMau02cauRepo(): LinqRepository<TtldMau02cau> {
    return (
      this.TtldMau02cau ||
      (this.TtldMau02cau = new LinqRepository(this.dataSource, TtldMau02cau))
    );
  }
  // tinhtrang hop dong
  private DmTinhTrangHopdong: LinqRepository<TblDmTinhTrangHopdong>;
  TinhTrangHopdongRepo(): LinqRepository<TblDmTinhTrangHopdong> {
    return (
      this.DmTinhTrangHopdong ||
      (this.DmTinhTrangHopdong = new LinqRepository(
        this.dataSource,
        TblDmTinhTrangHopdong,
      ))
    );
  }
  // ket qua chap noi
  private tblChapNoi: LinqRepository<TblChapNoi>;
  TblChapNoiRepo(): LinqRepository<TblChapNoi> {
    return (
      this.tblChapNoi ||
      (this.tblChapNoi = new LinqRepository(this.dataSource, TblChapNoi))
    );
  }
  private TblChapNoiKetQua: LinqRepository<TblChapNoiKetQua>;
  TblChapNoiKetQuaRepo(): LinqRepository<TblChapNoiKetQua> {
    return (
      this.TblChapNoiKetQua ||
      (this.TblChapNoiKetQua = new LinqRepository(
        this.dataSource,
        TblChapNoiKetQua,
      ))
    );
  }
  private TblChapNoiKieu: LinqRepository<TblChapNoiKieu>;
  TblChapNoiKieuRepo(): LinqRepository<TblChapNoiKieu> {
    return (
      this.TblChapNoiKieu ||
      (this.TblChapNoiKieu = new LinqRepository(
        this.dataSource,
        TblChapNoiKieu,
      ))
    );
  }
  private TblDmDoTuoi: LinqRepository<TblDmDoTuoi>;
  TblDmDoTuoiRepo(): LinqRepository<TblDmDoTuoi> {
    return (
      this.TblDmDoTuoi ||
      (this.TblDmDoTuoi = new LinqRepository(this.dataSource, TblDmDoTuoi))
    );
  }
  // lich hen
  private TblDmLichHen: LinqRepository<TblDmLichHen>;
  TblDmLichHenRepo(): LinqRepository<TblDmLichHen> {
    return (
      this.TblDmLichHen ||
      (this.TblDmLichHen = new LinqRepository(this.dataSource, TblDmLichHen))
    );
  }
  private TblDmLoaiLichHen: LinqRepository<TblDmLoaiLichHen>;
  TblDmLoaiLichHenRepo(): LinqRepository<TblDmLoaiLichHen> {
    return (
      this.TblDmLoaiLichHen ||
      (this.TblDmLoaiLichHen = new LinqRepository(
        this.dataSource,
        TblDmLoaiLichHen,
      ))
    );
  }
  private TblDmPhienGiaoDich: LinqRepository<TblDmPhienGiaoDich>;
  TblDmPhienGiaoDichRepo(): LinqRepository<TblDmPhienGiaoDich> {
    return (
      this.TblDmPhienGiaoDich ||
      (this.TblDmPhienGiaoDich = new LinqRepository(
        this.dataSource,
        TblDmPhienGiaoDich,
      ))
    );
  }
  private TblTuyenDungInvite: LinqRepository<TblTuyenDungInvite>;
  TblTuyenDungInviteRepo(): LinqRepository<TblTuyenDungInvite> {
    return (
      this.TblTuyenDungInvite ||
      (this.TblTuyenDungInvite = new LinqRepository(
        this.dataSource,
        TblTuyenDungInvite,
      ))
    );
  }
  // Danh sach giai quyet viec lam
  private TblVieclamUngVien: LinqRepository<TblVieclamUngVien>;
  TblVieclamUngVienRepo(): LinqRepository<TblVieclamUngVien> {
    return (
      this.TblVieclamUngVien ||
      (this.TblVieclamUngVien = new LinqRepository(
        this.dataSource,
        TblVieclamUngVien,
      ))
    );
  }

  private tblDmChinhsachLuong: LinqRepository<TblDmChinhsachLuong>;
  TblDmChinhsachLuongRepo(): LinqRepository<TblDmChinhsachLuong> {
    return (
      this.tblDmChinhsachLuong ||
      (this.tblDmChinhsachLuong = new LinqRepository(
        this.dataSource,
        TblDmChinhsachLuong,
      ))
    );
  }
  // Ban tin ttld
  // 1.
  private TmpBantinCvl: LinqRepository<TmpBantinCvl>;
  TmpBantinCvlRepo(): LinqRepository<TmpBantinCvl> {
    return (
      this.TmpBantinCvl ||
      (this.TmpBantinCvl = new LinqRepository(this.dataSource, TmpBantinCvl))
    );
  }
  // 2.

  private TmpBantinHtm: LinqRepository<TmpBantinHtm>;
  TmpBantinHtmRepo(): LinqRepository<TmpBantinHtm> {
    return (
      this.TmpBantinHtm ||
      (this.TmpBantinHtm = new LinqRepository(this.dataSource, TmpBantinHtm))
    );
  }
  // 3.
  private TtldBantinDvvl: LinqRepository<TtldBantinDvvl>;
  TtldBantinDvvlRepo(): LinqRepository<TtldBantinDvvl> {
    return (
      this.TtldBantinDvvl ||
      (this.TtldBantinDvvl = new LinqRepository(
        this.dataSource,
        TtldBantinDvvl,
      ))
    );
  }
  private TtldBantinDvvlChitiet: LinqRepository<TtldBantinDvvlChitiet>;
  TtldBantinDvvlChitietRepo(): LinqRepository<TtldBantinDvvlChitiet> {
    return (
      this.TtldBantinDvvlChitiet ||
      (this.TtldBantinDvvlChitiet = new LinqRepository(
        this.dataSource,
        TtldBantinDvvlChitiet,
      ))
    );
  }
  private TtldDmloaibantin: LinqRepository<TtldDmloaibantin>;
  TtldDmloaibantinRepo(): LinqRepository<TtldDmloaibantin> {
    return (
      this.TtldDmloaibantin ||
      (this.TtldDmloaibantin = new LinqRepository(
        this.dataSource,
        TtldDmloaibantin,
      ))
    );
  }
  // cau hinh ttld ban tin tinh
  private TtldBangSolieu: LinqRepository<TtldBangSolieu>;
  TtldBangSolieuRepo(): LinqRepository<TtldBangSolieu> {
    return (
      this.TtldBangSolieu ||
      (this.TtldBangSolieu = new LinqRepository(
        this.dataSource,
        TtldBangSolieu,
      ))
    );
  }
  private TtldDmNhomsolieu: LinqRepository<TtldDmNhomsolieu>;
  TtldDmNhomsolieuRepo(): LinqRepository<TtldDmNhomsolieu> {
    return (
      this.TtldDmNhomsolieu ||
      (this.TtldDmNhomsolieu = new LinqRepository(
        this.dataSource,
        TtldDmNhomsolieu,
      ))
    );
  }
  // 4.
  private TmpBaocao: LinqRepository<TmpBaocao>;
  TmpBaocaoRepo(): LinqRepository<TmpBaocao> {
    return (
      this.TmpBaocao ||
      (this.TmpBaocao = new LinqRepository(this.dataSource, TmpBaocao))
    );
  }
  // 5. Mo hinh
  private TtldDmMohinh: LinqRepository<TtldDmMohinh>;
  TtldDmMohinhRepo(): LinqRepository<TtldDmMohinh> {
    return (
      this.TtldDmMohinh ||
      (this.TtldDmMohinh = new LinqRepository(this.dataSource, TtldDmMohinh))
    );
  }
  // 6. Du lieu ban tin
  private TtldBantinchitiet: LinqRepository<TtldBantinchitiet>;
  TtldBantinchitietRepo(): LinqRepository<TtldBantinchitiet> {
    return (
      this.TtldBantinchitiet ||
      (this.TtldBantinchitiet = new LinqRepository(
        this.dataSource,
        TtldBantinchitiet,
      ))
    );
  }
  private TblDmNhomtuoi: LinqRepository<TblDmNhomtuoi>;
  TblDmNhomtuoiRepo(): LinqRepository<TblDmNhomtuoi> {
    return (
      this.TblDmNhomtuoi ||
      (this.TblDmNhomtuoi = new LinqRepository(this.dataSource, TblDmNhomtuoi))
    );
  }
  // Du lieu phan tich
  // 1. Cơ cấu dân số địa phương (*)
  private TblAppCtDanso: LinqRepository<TblAppCtDanso>;
  TblAppCtDansoRepo(): LinqRepository<TblAppCtDanso> {
    return (
      this.TblAppCtDanso ||
      (this.TblAppCtDanso = new LinqRepository(this.dataSource, TblAppCtDanso))
    );
  }
  // 2. Chỉ tiêu KTXH địa phương (*)
  private TblAppCtktxh: LinqRepository<TblAppCtktxh>;
  TblAppCtktxhRepo(): LinqRepository<TblAppCtktxh> {
    return (
      this.TblAppCtktxh ||
      (this.TblAppCtktxh = new LinqRepository(this.dataSource, TblAppCtktxh))
    );
  }
  // 3.
  private TtldDansoB1: LinqRepository<TtldDansoB1>;
  TtldDansoB1Repo(): LinqRepository<TtldDansoB1> {
    return (
      this.TtldDansoB1 ||
      (this.TtldDansoB1 = new LinqRepository(this.dataSource, TtldDansoB1))
    );
  }
  // 4.
  private TtldDansoB2: LinqRepository<TtldDansoB2>;
  TtldDansoB2Repo(): LinqRepository<TtldDansoB2> {
    return (
      this.TtldDansoB2 ||
      (this.TtldDansoB2 = new LinqRepository(this.dataSource, TtldDansoB2))
    );
  }
  // 5.
  private TtldDansoB3: LinqRepository<TtldDansoB3>;
  TtldDansoB3Repo(): LinqRepository<TtldDansoB3> {
    return (
      this.TtldDansoB3 ||
      (this.TtldDansoB3 = new LinqRepository(this.dataSource, TtldDansoB3))
    );
  }
  // 6.
  private TtldDansoB4: LinqRepository<TtldDansoB4>;
  TtldDansoB4Repo(): LinqRepository<TtldDansoB4> {
    return (
      this.TtldDansoB4 ||
      (this.TtldDansoB4 = new LinqRepository(this.dataSource, TtldDansoB4))
    );
  }
  // 9.
  private TtldDansoB5Dubao: LinqRepository<TtldDansoB5Dubao>;
  TtldDansoB5DubaoRepo(): LinqRepository<TtldDansoB5Dubao> {
    return (
      this.TtldDansoB5Dubao ||
      (this.TtldDansoB5Dubao = new LinqRepository(
        this.dataSource,
        TtldDansoB5Dubao,
      ))
    );
  }
  // 7. Số trẻ mới sinh trong kỳ (B8*)
  private TtldDansoB8: LinqRepository<TtldDansoB8>;
  TtldDansoB8Repo(): LinqRepository<TtldDansoB8> {
    return (
      this.TtldDansoB8 ||
      (this.TtldDansoB8 = new LinqRepository(this.dataSource, TtldDansoB8))
    );
  }
  // 10. Tỉ suất nhập cư di cư (B10*)
  private TtldDansoB10: LinqRepository<TtldDansoB10>;
  TtldDansoB10Repo(): LinqRepository<TtldDansoB10> {
    return (
      this.TtldDansoB10 ||
      (this.TtldDansoB10 = new LinqRepository(this.dataSource, TtldDansoB10))
    );
  }
  // 11. Kết quả dự báo dân số tỉnh (B9)
  private TtldDansoB9Dubao: LinqRepository<TtldDansoB9Dubao>;
  TtldDansoB9DubaoRepo(): LinqRepository<TtldDansoB9Dubao> {
    return (
      this.TtldDansoB9Dubao ||
      (this.TtldDansoB9Dubao = new LinqRepository(
        this.dataSource,
        TtldDansoB9Dubao,
      ))
    );
  }
  // 12. Dự báo nguồn lực lượng lao động
  private TtldDansoDubaoLd: LinqRepository<TtldDansoDubaoLd>;
  TtldDansoDubaoLdRepo(): LinqRepository<TtldDansoDubaoLd> {
    return (
      this.TtldDansoDubaoLd ||
      (this.TtldDansoDubaoLd = new LinqRepository(
        this.dataSource,
        TtldDansoDubaoLd,
      ))
    );
  }
  // 8. Dự báo nguồn lực lượng lao động
  private TtldDansoTfr: LinqRepository<TtldDansoTfr>;
  TtldDansoTfrRepo(): LinqRepository<TtldDansoTfr> {
    return (
      this.TtldDansoTfr ||
      (this.TtldDansoTfr = new LinqRepository(this.dataSource, TtldDansoTfr))
    );
  }
  // M04T01
  private TtldMau04baocao: LinqRepository<TtldMau04baocao>;
  TtldMau04baocaoRepo(): LinqRepository<TtldMau04baocao> {
    return (
      this.TtldMau04baocao ||
      (this.TtldMau04baocao = new LinqRepository(
        this.dataSource,
        TtldMau04baocao,
      ))
    );
  }
  // M04chitiet
  private TtldMau04Chitiet: LinqRepository<TtldMau04Chitiet>;
  TtldMau04ChitietRepo(): LinqRepository<TtldMau04Chitiet> {
    return (
      this.TtldMau04Chitiet ||
      (this.TtldMau04Chitiet = new LinqRepository(
        this.dataSource,
        TtldMau04Chitiet,
      ))
    );
  }
  // ND70
  private TblTuyenDungXkld: LinqRepository<TblTuyenDungXkld>;
  TblTuyenDungXkldRepo(): LinqRepository<TblTuyenDungXkld> {
    return (
      this.TblTuyenDungXkld ||
      (this.TblTuyenDungXkld = new LinqRepository(
        this.dataSource,
        TblTuyenDungXkld,
      ))
    );
  }
  // ND70
  private TblTuyendungN70Dk: LinqRepository<TblTuyendungN70Dk>;
  TblTuyendungN70DkRepo(): LinqRepository<TblTuyendungN70Dk> {
    return (
      this.TblTuyendungN70Dk ||
      (this.TblTuyendungN70Dk = new LinqRepository(
        this.dataSource,
        TblTuyendungN70Dk,
      ))
    );
  }
  // ND70
  private TblTuyenDungN70Change: LinqRepository<TblTuyenDungN70Change>;
  TblTuyenDungN70ChangeRepo(): LinqRepository<TblTuyenDungN70Change> {
    return (
      this.TblTuyenDungN70Change ||
      (this.TblTuyenDungN70Change = new LinqRepository(
        this.dataSource,
        TblTuyenDungN70Change,
      ))
    );
  }
}
