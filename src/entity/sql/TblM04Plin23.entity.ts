import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblHoSoUngVien } from './TblHoSoUngVien.entity';

@Index('PK_tblM04TheodoiVL', ['id'], { unique: true })
@Entity('tblM04PLIN23', { schema: 'dbo' })
export class TblM04Plin23 {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'Id' })
  id: string;

  @Column('datetime', { name: 'Ngay', default: () => 'getdate()' })
  ngay: Date;

  @Column('varchar', { name: 'Maphieu', length: 20 })
  maphieu: string;

  @Column('varchar', { name: 'MahosoUV', length: 20 })
  mahosoUv: string;

  @Column('bigint', { name: 'id01APLI', nullable: true })
  id01Apli: string | null;

  @Column('bigint', { name: 'idM02T11', nullable: true })
  idM02T11: string | null;

  @Column('bigint', { name: 'IdVL', nullable: true })
  idVl: string | null;

  @Column('bigint', { name: 'IdDoanhNghiep' })
  idDoanhNghiep: string;

  @Column('int', { name: 'IdChucdanh' })
  idChucdanh: number;

  @Column('int', { name: 'NganhId' })
  nganhId: number;

  @Column('int', { name: 'IdMucluong' })
  IdMucLuong: number;

  @Column('numeric', {
    name: 'Tienluong',
    precision: 18,
    scale: 0,
    default: () => '(0)',
  })
  tienluong: number;

  @Column('varchar', { name: 'IdLoaiDHLD', length: 4 })
  idLoaiDhld: string;

  @Column('int', { name: 'ThoihanHopdong', default: () => '(0)' })
  thoihanHopdong: number;

  @Column('datetime', { name: 'Ngaybatdau', default: () => 'getdate()' })
  ngaybatdau: Date;

  @Column('datetime', { name: 'Ngayketthuc', default: () => 'getdate()' })
  ngayketthuc: Date;

  @Column('datetime', { name: 'Ngayktthucte', default: () => 'getdate()' })
  ngayktthucte: Date;

  @Column('bit', { name: 'HethanHD', default: () => '(0)' })
  hethanHd: boolean;

  @Column('nvarchar', { name: 'Ghichu', nullable: true, length: 4000 })
  ghichu: string | null;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('datetime', { name: 'CreatedDate', default: () => 'getdate()' })
  createdDate: Date;

  @Column('varchar', {
    name: 'CreatedBy',
    length: 50,
    default: () => "'System'",
  })
  createdBy: string;

  @Column('datetime', { name: 'ModifiredDate', default: () => 'getdate()' })
  modifiredDate: Date;

  @Column('nvarchar', {
    name: 'ModifiredBy',
    length: 50,
    default: () => "N'System'",
  })
  modifiredBy: string;

  @Column('bit', { name: 'IsThatnghiep', nullable: true })
  isThatnghiep: boolean | null;

  @Column('int', { name: 'SoQDBHTN', nullable: true })
  soQdbhtn: number | null;

  @Column('datetime', { name: 'NgayQD', nullable: true })
  ngayQd: Date | null;

  @ManyToOne(
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.tblM04Plins,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'Iduv', referencedColumnName: 'id' }])
  idUv: TblHoSoUngVien;
}
