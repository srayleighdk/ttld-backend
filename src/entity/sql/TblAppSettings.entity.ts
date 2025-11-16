import { Column, Entity, Index } from 'typeorm';

@Index('PK_tblAppSettings', ['idInformation'], { unique: true })
@Entity('tblAppSettings', { schema: 'dbo' })
export class TblAppSettings {
  @Column('bit', { primary: true, name: 'IdInformation' })
  idInformation: boolean;

  @Column('varchar', { name: 'Madonvi', nullable: true, length: 15 })
  madonvi: string | null;

  @Column('nvarchar', { name: 'NoiNopHoSo', nullable: true, length: 4000 })
  noiNopHoSo: string | null;

  @Column('nvarchar', {
    name: 'HoSoTuyenDungBaoGom',
    nullable: true,
    length: 4000,
  })
  hoSoTuyenDungBaoGom: string | null;

  @Column('nvarchar', { name: 'GhiChuTuyenDung', nullable: true, length: 4000 })
  ghiChuTuyenDung: string | null;

  @Column('nvarchar', {
    name: 'QuyenLoiTuyenDung',
    nullable: true,
    length: 4000,
  })
  quyenLoiTuyenDung: string | null;

  @Column('nvarchar', { name: 'Noinhanbaocao', nullable: true, length: 4000 })
  noinhanbaocao: string | null;

  @Column('varchar', { name: 'EmailDefault', nullable: true, length: 150 })
  emailDefault: string | null;

  @Column('varchar', { name: 'PasswordDefault', nullable: true, length: 150 })
  passwordDefault: string | null;

  @Column('varchar', { name: 'SmtpServer', nullable: true, length: 150 })
  smtpServer: string | null;

  @Column('int', { name: 'SmtpPort', nullable: true, default: () => '(25)' })
  smtpPort: number | null;

  @Column('bit', { name: 'EnableSsl', nullable: true, default: () => '(1)' })
  enableSsl: boolean | null;

  @Column('bit', {
    name: 'SmtpUseDefaultCredentials',
    nullable: true,
    default: () => '(0)',
  })
  smtpUseDefaultCredentials: boolean | null;

  @Column('varchar', { name: 'EmailUser', nullable: true, length: 255 })
  emailUser: string | null;

  @Column('varchar', { name: 'EmailPassword', nullable: true, length: 255 })
  emailPassword: string | null;

  @Column('nvarchar', { name: 'LicenseKey', nullable: true, length: 255 })
  licenseKey: string | null;

  @Column('varchar', { name: 'MaTinh', nullable: true, length: 2 })
  maTinh: string | null;

  @Column('varchar', { name: 'MaHuyen', nullable: true, length: 5 })
  maHuyen: string | null;

  @Column('varchar', { name: 'MaXa', nullable: true, length: 8 })
  maXa: string | null;

  @Column('int', { name: 'TuoiLDNam', nullable: true })
  tuoiLdNam: number | null;

  @Column('int', { name: 'TuoiLDNu', nullable: true })
  tuoiLdNu: number | null;

  @Column('int', { name: 'Ngaydk1', nullable: true })
  ngaydk1: number | null;

  @Column('int', { name: 'Ngaydk2', nullable: true })
  ngaydk2: number | null;

  @Column('numeric', {
    name: 'KNLDNam',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  knldNam: number | null;

  @Column('numeric', {
    name: 'KNLDNu',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  knldNu: number | null;

  @Column('numeric', {
    name: 'TyleNam',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  tyleNam: number | null;

  @Column('numeric', {
    name: 'TyleNu',
    nullable: true,
    precision: 18,
    scale: 2,
  })
  tyleNu: number | null;

  @Column('nvarchar', { name: 'phongxb', nullable: true, length: 255 })
  phongxb: string | null;

  @Column('nvarchar', { name: 'nguonxb', nullable: true, length: 255 })
  nguonxb: string | null;

  @Column('int', { name: 'Chutrinh', default: () => '(3)' })
  chutrinh: number;

  @Column('bit', { name: 'Charge', default: () => '(0)' })
  charge: boolean;

  @Column('datetime', { name: 'ExpDate', default: () => 'getdate()' })
  expDate: Date;

  @Column('int', { name: 'IdTinh', default: () => '(0)' })
  idTinh: number;

  @Column('int', { name: 'Idxa', default: () => '(0)' })
  idxa: number;
}
