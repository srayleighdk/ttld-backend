import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as ExcelJS from 'exceljs';
import { Response } from 'express';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { AuthService } from './auth.service';
import { TbUser } from 'src/entity/sql/TbUser.entity';
import { UserService } from './user.service';

// const colStatus = 22;
// let countNumbeerrr = 0;
// let countUpdatee = 0;
// let countRowExcel = 0;
@Injectable()
export class ExcelService {
  constructor(
    private readonly authServices: AuthService,
    private readonly userService: UserService,
  ) {}
  async generateExcel(data: any[], res: Response, TYPE: string) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Data');
    if (TYPE === 'ALL_USER') {
      worksheet.columns = [
        { header: 'ID', key: 'idUser', width: 15 },
        { header: 'Nhóm ID', key: 'idUserGroup', width: 15 },
        { header: 'Mã Nhân viên', key: 'manv', width: 20 },
        { header: 'Tài khoản', key: 'userName', width: 20 },
        { header: 'Password', key: 'password', width: 15 },
        { header: 'Tên', key: 'name', width: 20 },
        { header: 'Số Điện Thoại', key: 'phone', width: 15 },
        { header: 'Email', key: 'email', width: 25 },
        { header: 'Địa chỉ', key: 'address', width: 30 },
        { header: 'Ngày sinh', key: 'birdthday', width: 15 },
        { header: 'STT Hiển thị', key: 'displayOrder', width: 15 },
        { header: 'Ngày tạo', key: 'createdDate', width: 25 },
        { header: 'Tạo bởi', key: 'createdBy', width: 20 },
        { header: 'Ngày chỉnh sửa', key: 'modifiredDate', width: 25 },
        { header: 'Người chỉnh sửa', key: 'modifiredBy', width: 20 },
        { header: 'Trạng thái', key: 'status', width: 10 },
        { header: 'Quản trị viên', key: 'isAdmin', width: 10 },
        { header: 'Duyệt biên tập', key: 'duyetbientap', width: 10 },
        { header: 'Duyệt chuyên tin', key: 'duyetchuyentin', width: 10 },
        { header: 'Duyệt cấp phòng', key: 'duyetcapphong', width: 10 },
        { header: 'Duyệt giám đốc', key: 'duyetgiamdoc', width: 10 },
        { header: 'Cấp duyệt', key: 'idCapduyet', width: 15 },
      ];
    } else if (TYPE === 'ALL_GROUP') {
      worksheet.columns = [
        { header: 'Nhóm ID', key: 'idUserGroup', width: 10 },
        { header: 'ID Nhóm Cha', key: 'parentId', width: 15 },
        { header: 'Tên', key: 'name', width: 35 },
        { header: 'Mô tả', key: 'description', width: 45 },
        { header: 'STT Hiển thị', key: 'displayOrder', width: 13 },
        { header: 'Cấp độ Nhóm', key: 'groupLevel', width: 13 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'USERS_TEMPLATE') {
      worksheet.columns = [
        { header: 'Nhóm ID', key: 'idUserGroup', width: 15 },
        { header: 'Mã Nhân viên', key: 'manv', width: 20 },
        { header: 'Tài khoản', key: 'userName', width: 20 },
        { header: 'Password', key: 'password', width: 15 },
        { header: 'Tên', key: 'name', width: 20 },
        { header: 'Số Điện Thoại', key: 'phone', width: 15 },
        { header: 'Email', key: 'email', width: 25 },
        { header: 'Địa chỉ', key: 'address', width: 30 },
        { header: 'Ngày sinh', key: 'birdthday', width: 15 },
        { header: 'STT Hiển thị', key: 'displayOrder', width: 15 },
        // { header: 'Ngày tạo', key: 'createdDate', width: 25 },
        // { header: 'Tạo bởi', key: 'createdBy', width: 20 },
        // { header: 'Ngày chỉnh sửa', key: 'modifiredDate', width: 25 },
        // { header: 'Người chỉnh sửa', key: 'modifiredBy', width: 20 },
        { header: 'Trạng thái', key: 'status', width: 10 },
        { header: 'Quản trị viên', key: 'isAdmin', width: 10 },
        { header: 'Duyệt biên tập', key: 'duyetbientap', width: 10 },
        { header: 'Duyệt chuyên tin', key: 'duyetchuyentin', width: 10 },
        { header: 'Duyệt cấp phòng', key: 'duyetcapphong', width: 10 },
        { header: 'Duyệt giám đốc', key: 'duyetgiamdoc', width: 10 },
        { header: 'Cấp duyệt', key: 'idCapduyet', width: 15 },
      ];
    } else if (TYPE === 'GROUP_TEMPLATE') {
      worksheet.columns = [
        { header: 'Nhóm ID', key: 'idUserGroup', width: 10 },
        { header: 'ID Nhóm Cha', key: 'parentId', width: 15 },
        { header: 'Tên', key: 'name', width: 35 },
        { header: 'Mô tả', key: 'description', width: 45 },
        { header: 'STT Hiển thị', key: 'displayOrder', width: 13 },
        { header: 'Cấp độ Nhóm', key: 'groupLevel', width: 13 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'KY_NANG') {
      worksheet.columns = [
        { header: 'Thứ tự', key: 'displayOrder', width: 10 },
        { header: 'ID', key: 'idkn', width: 10 },
        { header: 'Tên', key: 'ten', width: 45 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'DIEU_KIEN') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Tên', key: 'ten', width: 30 },
        { header: 'Row ID', key: 'rowid', width: 10 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'KINH_NGHIEM') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Tên', key: 'ten', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'TG_LAMVIEC') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Mã', key: 'maThoigian', width: 10 },
        { header: 'Tên', key: 'tenThoigian', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'DOI_TUONG') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'ID', key: 'dtcsId', width: 10 },
        { header: 'Tên', key: 'dtcsTen', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'MUC_LUONG') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'ID', key: 'idMucLuong', width: 10 },
        { header: 'Tên', key: 'tenMucLuong', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'CA_LAM') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Mã', key: 'ma', width: 10 },
        { header: 'Tên', key: 'ten', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'PHONG_BAN') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Mã', key: 'maphong', width: 10 },
        { header: 'Tên', key: 'tenphong', width: 30 },
        { header: 'Địa chỉ', key: 'diachi', width: 20 },
        { header: 'SĐT', key: 'dienthoai', width: 15 },
        { header: 'Email', key: 'email', width: 15 },
        { header: 'Lãnh đạo', key: 'lanhdao', width: 15 },
        { header: 'Mã đơn vị', key: 'madonvi', width: 15 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'NHAN_VIEN') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'sott',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Mã', key: 'manv', width: 10 },
        { header: 'Mã hồ sơ', key: 'mahoso', width: 10 },
        { header: 'Họ lót', key: 'holot', width: 10 },
        { header: 'Họ tên', key: 'hoten', width: 10 },
        { header: 'Tên', key: 'ten', width: 30 },
        { header: 'Bí danh', key: 'bidanh', width: 30 },
        { header: 'Ngày sinh', key: 'ngaysinh', width: 30 },
        { header: 'Nơi sinh', key: 'noisinh', width: 20 },
        { header: 'Quê quán', key: 'quequan', width: 15 },
        { header: 'Giới tính', key: 'gioitinh', width: 15 },
        { header: 'ID trình độ', key: 'idtrinhdo', width: 15 },
        { header: 'ID ngoại ngữ', key: 'idngoaingu', width: 15 },
        { header: 'ID tin học', key: 'idtinhoc', width: 15 },
        { header: 'ID chuyên môn', key: 'idchuyenmon', width: 15 },
        { header: 'ID học vị', key: 'idhocvi', width: 15 },
        { header: 'ID chức vụ', key: 'idchucvu', width: 15 },
        { header: 'ID dân tộc', key: 'iddantoc', width: 15 },
        { header: 'ID tôn giáo', key: 'idtongiao', width: 15 },
        { header: 'CMND', key: 'socmnd', width: 15 },
        { header: 'Ngày cấp', key: 'ngaycap', width: 15 },
        { header: 'Nơi cấp', key: 'noicap', width: 15 },
        { header: 'Số BHXH', key: 'sobhxh', width: 15 },
        { header: 'Mã số thuế', key: 'masothue', width: 15 },
        { header: 'Địa chỉ', key: 'diachi', width: 15 },
        { header: 'SĐT', key: 'dienthoai', width: 15 },
        { header: 'Email', key: 'email', width: 15 },
        { header: 'Sở trường', key: 'sotruong', width: 15 },
        { header: 'Bằng cấp khác', key: 'bangcapkhac', width: 15 },
        { header: 'Chứng chỉ khác', key: 'chungchikhac', width: 15 },
        { header: 'Ưu điểm', key: 'uudiem', width: 15 },
        { header: 'Khuyết điểm', key: 'khuyetdiem', width: 15 },
        { header: 'Địa chỉ liên hệ', key: 'diachilienhe', width: 15 },
        { header: 'Kinh nghiệm', key: 'kinhnghiem', width: 15 },
        { header: 'Ngày lưu hồ sơ', key: 'ngayluuhs', width: 15 },
        { header: 'Lý do v', key: 'lydoluuhs', width: 15 },
        { header: 'ID đơn vị', key: 'iddonvi', width: 15 },
        {
          header: 'Ngày tạo',
          key: 'ngaynhap',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'nguoinhap',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'ngaysua',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'nguoisua',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'trangthai', width: 10 },
      ];
    } else if (TYPE === 'HOC_VI') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'sott',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Mã',
          key: 'ma',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tên',
          key: 'ten',
          width: 30,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'show', width: 10 },
      ];
    } else if (TYPE === 'QUY_MO') {
      worksheet.columns = [
        {
          header: 'Thứ tự',
          key: 'displayOrder',
          width: 10,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'ID', key: 'idQuymo', width: 10 },
        { header: 'Tên', key: 'tenQuymo', width: 30 },
        {
          header: 'Ngày tạo',
          key: 'createdDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Tạo bởi',
          key: 'createdBy',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Ngày chỉnh sửa',
          key: 'modifiredDate',
          width: 15,
          style: { alignment: { horizontal: 'center' } },
        },
        {
          header: 'Người chỉnh sửa',
          key: 'modifiredBy',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'CAP_DUYET') {
      worksheet.columns = [
        { header: 'ID', key: 'idCap', width: 10 },
        { header: 'Tên', key: 'ten', width: 30 },
        {
          header: 'Activate',
          key: 'activate',
          width: 18,
          style: { alignment: { horizontal: 'center' } },
        },
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else if (TYPE === 'M02TT11') {
      worksheet.columns = [
        { header: 'ID Phiếu', key: 'idphieu', width: 15 },
        { header: 'Ngày lập', key: 'ngaylap', width: 15 },
        { header: 'Mã phiếu', key: 'maphieu', width: 20 },
        { header: 'ID UV', key: 'iduv', width: 15 },
        { header: 'Họ tên', key: 'hoten', width: 25 },
        { header: 'Số CMND', key: 'soCmnd', width: 20 },
        // Add all other relevant columns from your data
        // ...
        { header: 'Trạng thái', key: 'status', width: 10 },
      ];
    } else {
      if (data.length > 0) {
        worksheet.columns = Object.keys(data[0]).map((key) => ({
          header: key,
          key: key,
          width: 15,
        }));
      }
    }

    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFF00' }, // Yellow background color
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });
    // Add rows
    data.forEach((data) => {
      worksheet.addRow(data);
    });

    // Set the response header and send the file
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader('Content-Disposition', `attachment; filename=${TYPE}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  }

  async readExcel(body: any[], author): Promise<any> {
    // const _author = await this.authServices.GetDetailUser(author.user_id);
    // const user: TbUser = new TbUser();
    let arr = [];
    if (body) {
      for (let i = 0; i < body.length; i++) {
        const element: any = body[i];
        try {
          const res = await this.userService.CreateUser(element, author);
          return res;
        } catch (error) {
          throw new HttpException(
            error.message,
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
        }
        // console.log('idUserGroup:', element.idUserGroup);
        // console.log('userName:', element.userName);
        // console.log('password:', element.password);
        // console.log('name:', element.name);
        // console.log('email:', element.email);
        // console.log('address:', element.address);
        // console.log('createdDate:', element.createdDate);
        // console.log('createdBy:', element.createdBy);
        // console.log('modifiredDate:', element.modifiredDate);
        // console.log('modifiredBy:', element.modifiredBy);
        // console.log('status:', element.status);
        // console.log('isAdmin:', element.isAdmin);
        // console.log('duyetbientap:', element.duyetbientap);
        // console.log('duyetchuyentin:', element.duyetchuyentin);
        // console.log('duyetcapphong:', element.duyetcapphong);
        // console.log('duyetgiamdoc:', element.duyetgiamdoc);
        // console.log('idCapduyet:', element.idCapduyet);
        // console.log('birthday:', element.birthday);
        // arr.push(element);
      }
    }

    // return {
    //   arr,
    //   _author,
    // };
  }
  // Du phong
  // async ImportExcelFile(file: any) {
  //   logger.info(`Start import...`);
  //   const now = Date.now();
  //   const workbook = new ExcelJS.Workbook();
  //   let data = await workbook.xlsx.load(file?.buffer);
  //   let worksheet = data.getWorksheet(1);
  //   if (!worksheet) {
  //     return null;
  //   }
  //   let rowCount = worksheet.rowCount;
  //   logger.info(`Sheet with rowCount: ${rowCount}`);
  //   let countAddNew = 0;
  //   let countError = 0;
  //   let countUpdate = 0;
  //   let arrAdcode = [];
  //   let arrUpdate = [];
  //   let ArrCanInsert = [];
  //   worksheet.getColumn(colStatus).width = 40;
  //   worksheet.getCell(1, colStatus).value = 'STATUS';
  //   worksheet.getCell(1, colStatus).alignment = {
  //     vertical: 'middle',
  //     horizontal: 'center',
  //   };
  //   worksheet.getCell(1, colStatus).font = { bold: true };
  //   for (let index = 2; index < rowCount + 1; index++) {
  //     let data = await this.CreateExcel(worksheet, index);
  //     try {
  //       if (data) {
  //         let userExist = await this.uow
  //           .TbUserRepo()
  //           .getOne()
  //           .where((x) => x.userName)
  //           .equal(data.userName, { matchCase: true })
  //           .catch((e) => {
  //             throw new Error(e);
  //           });

  //         if (userExist) {
  //           countError++;
  //           worksheet.getCell(index, colStatus).value = 'User already exists';
  //         } else {
  //           const userNameArray = data?.userName.map((value) => value.trim());
  //           let countDupplicate = 0;
  //           for (let m = 0; m < userNameArray.length; m++) {
  //             const userName = userNameArray[m];
  //             const _userNameCheck = await this.uow
  //               .TbUserRepo()
  //               .getAll()
  //               .where((x) => x.userName)
  //               .equal(userName, { matchCase: true })
  //               .catch((err) => {
  //                 err;
  //               });
  //             if (_userNameCheck?.length > 0) {
  //               countDupplicate++;
  //               // worksheet.getCell(index, colStatus).value = 'Not Inserted';
  //             }
  //           }
  //           if (countDupplicate === 0) {
  //             ArrCanInsert.push(data);
  //             countAddNew++;
  //             worksheet.getCell(index, colStatus).value = 'Inserted';
  //           } else {
  //             worksheet.getCell(index, colStatus).value =
  //               'Not Inserted, Duplicate entries found !';
  //             countError++;
  //           }
  //         }
  //       } else {
  //         countError++;
  //         worksheet.getCell(index, colStatus).value =
  //           'Not Inserted , check again !';
  //       }
  //     } catch (error) {
  //       // worksheet.getCell(index, colStatus).value = "An error has occurred in the database interaction"
  //       worksheet.getCell(index, colStatus).value = error.toString();
  //       countError++;
  //     }
  //   }
  //   if (ArrCanInsert.length > 0) {
  //     await this.uow
  //       .TbUserRepo()
  //       .create(ArrCanInsert)
  //       .catch((e) => {
  //         throw e;
  //       });
  //   }
  //   if (arrAdcode.length > 0) {
  //     await this.uow
  //       .TbUserRepo()
  //       .create(arrAdcode)
  //       .catch((e) => {
  //         throw e;
  //       });
  //   }

  //   worksheet.addRow([]);
  //   worksheet.addRow(['Inserted', 'Error']).font = { bold: true };
  //   worksheet.getCell(rowCount + 2, 1).border = {
  //     left: { style: 'medium' },
  //     top: { style: 'medium' },
  //   };
  //   worksheet.getCell(rowCount + 2, 2).border = {
  //     top: { style: 'medium' },
  //     right: { style: 'medium' },
  //   };
  //   worksheet.addRow([countAddNew, countError]);
  //   worksheet.getCell(rowCount + 3, 1).border = {
  //     left: { style: 'medium' },
  //     bottom: { style: 'medium' },
  //   };
  //   worksheet.getCell(rowCount + 3, 2).border = {
  //     right: { style: 'medium' },
  //     bottom: { style: 'medium' },
  //   };
  //   logger.info(`Sheet Inserted: ${countAddNew}`);
  //   logger.info(`Sheet Error: ${countError}`);
  //   logger.info(`End import adcode... ${Date.now() - now}ms`);
  //   countNumbeerrr = countError;
  //   countUpdatee = countUpdate;
  //   countRowExcel = countAddNew++;
  //   return { workbook, countError };
  // }

  // async CreateExcel(worksheet: any, index): Promise<any> {
  //   let idUserGroup = worksheet.getCell(index, 2).value?.toString()?.trim();
  //   let manv = worksheet.getCell(index, 3).value?.toString()?.trim();
  //   let userName = worksheet.getCell(index, 4).value?.toString()?.trim();
  //   let password = worksheet.getCell(index, 5).value?.toString()?.trim();
  //   let name = worksheet.getCell(index, 6).value?.toString()?.trim();
  //   let phone = worksheet.getCell(index, 7).value?.toString()?.trim();
  //   let email = worksheet.getCell(index, 8).value?.toString()?.trim();
  //   let address = worksheet.getCell(index, 9).value?.toString()?.trim();
  //   let birdthday = worksheet.getCell(index, 10).value?.toString()?.trim();
  //   let displayOrder = worksheet.getCell(index, 11).value?.toString()?.trim();
  //   let status = worksheet.getCell(index, 12).value?.toString()?.trim();
  //   let isAdmin = worksheet.getCell(index, 13).value?.toString()?.trim();
  //   let duyetbientap = worksheet.getCell(index, 14).value?.toString()?.trim();
  //   let duyetchuyentin = worksheet.getCell(index, 15).value?.toString()?.trim();
  //   let duyetcapphong = worksheet.getCell(index, 16).value?.toString()?.trim();
  //   let duyetgiamdoc = worksheet.getCell(index, 17).value?.toString()?.trim();
  //   let idCapduyet = worksheet.getCell(index, 18).value?.toString()?.trim();
  //   // if (product_name?.richText) {
  //   //   product_name = product_name?.richText?.[0]?.text;
  //   // }
  //   // let ean = worksheet.getCell(index, 2).value?.toString()?.trim();
  //   // let sku_desc = product_name;
  //   // let box_adcode = worksheet.getCell(index, 4).value?.toString()?.trim();
  //   // let ad_code = worksheet.getCell(index, 5).value?.toString()?.trim();

  //   if (CheckEmpty(idUserGroup)) {
  //     worksheet.getCell(index, colStatus).value =
  //       'idUserGroup ' + errorImportColumn.empty;
  //     return null;
  //   }
  //   if (CheckEmpty(email)) {
  //     worksheet.getCell(index, colStatus).value =
  //       'email ' + errorImportColumn.empty;
  //     return null;
  //   }
  //   if (CheckEmpty(userName)) {
  //     worksheet.getCell(index, colStatus).value =
  //       'userName ' + errorImportColumn.empty;
  //     return null;
  //   }
  //   if (CheckEmpty(password)) {
  //     worksheet.getCell(index, colStatus).value =
  //       'password ' + errorImportColumn.empty;
  //     return null;
  //   }
  //   if (CheckEmpty(name)) {
  //     worksheet.getCell(index, colStatus).value =
  //       'name ' + errorImportColumn.empty;
  //     return null;
  //   }

  //   let user = new TbUser();
  //   user.idUserGroup = idUserGroup;
  //   user.manv = manv;
  //   user.userName = userName;
  //   user.password = password;
  //   user.name = name;
  //   user.phone = phone;
  //   user.email = email;
  //   user.address = address;
  //   user.birdthday = birdthday;
  //   user.displayOrder = displayOrder;
  //   user.status = status;
  //   user.isAdmin = isAdmin;
  //   user.duyetbientap = duyetbientap;
  //   user.duyetchuyentin = duyetchuyentin;
  //   user.duyetbientap = duyetbientap;
  //   user.duyetcapphong = duyetcapphong;
  //   user.duyetgiamdoc = duyetgiamdoc;
  //   user.idCapduyet = idCapduyet;
  //   return user;
  //   // } else {
  //   //   return null;
  //   // }
  // }

  // getInfoExcel() {
  //   return {
  //     err: countNumbeerrr,
  //     success: countRowExcel,
  //     update: countUpdatee,
  //   };
  // }
}
