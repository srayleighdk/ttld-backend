import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblNhaTuyenDung } from './TblNhaTuyenDung.entity';

@Index('PK_tblHopdong', ['idHd'], { unique: true })
@Entity('tblHopdong', { schema: 'dbo' })
export class TblHopdong {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'IdHD' })
  idHd: string;

  @Column('bigint', { name: 'IdTuyenDung' })
  idTuyenDung: string;

  @Column('nvarchar', { name: 'DaidienDN', nullable: true, length: 50 })
  daidienDn: string | null;

  @Column('nvarchar', { name: 'Chucvu', nullable: true, length: 50 })
  chucvu: string | null;

  @Column('bigint', { name: 'IdUngvien' })
  idUngvien: string;

  @Column('nvarchar', { name: 'Tieude', nullable: true, length: 255 })
  tieude: string | null;

  @Column('int', { name: 'SoHD' })
  soHd: number;

  @Column('datetime', { name: 'NgayHD', default: () => 'getdate()' })
  ngayHd: Date;

  @Column('datetime', { name: 'NgayHL', default: () => 'getdate()' })
  ngayHl: Date;

  @Column('datetime', { name: 'NgayBNTN', default: () => 'getdate()' })
  ngayBntn: Date;

  @Column('varchar', { name: 'MstUV', nullable: true, length: 20 })
  mstUv: string | null;

  @Column('varchar', { name: 'IdLoaiHD', nullable: true, length: 4 })
  idLoaiHd: string | null;

  @Column('nvarchar', { name: 'NoiLamviec', nullable: true, length: 255 })
  noiLamviec: string | null;

  @Column('nvarchar', { name: 'BophanLamviec', nullable: true, length: 255 })
  bophanLamviec: string | null;

  @Column('int', { name: 'IdChucdanh', default: () => '(0)' })
  idChucdanh: number;

  @Column('numeric', {
    name: 'Tienluong',
    nullable: true,
    precision: 18,
    scale: 0,
  })
  tienluong: number | null;

  @Column('numeric', {
    name: 'Phucap',
    nullable: true,
    precision: 18,
    scale: 0,
  })
  phucap: number | null;

  @Column('nvarchar', { name: 'Nhiemvuchinh', nullable: true, length: 1024 })
  nhiemvuchinh: string | null;

  @Column('nvarchar', { name: 'Dieu1', nullable: true })
  dieu1: string | null;

  @Column('nvarchar', { name: 'Dieu2', nullable: true })
  dieu2: string | null;

  @Column('nvarchar', { name: 'Dieu3', nullable: true })
  dieu3: string | null;

  @Column('nvarchar', { name: 'Dieu4', nullable: true })
  dieu4: string | null;

  @Column('nvarchar', { name: 'Dieu5', nullable: true })
  dieu5: string | null;

  @Column('nvarchar', { name: 'Dieu6', nullable: true })
  dieu6: string | null;

  @Column('nvarchar', { name: 'Dieu7', nullable: true })
  dieu7: string | null;

  @Column('nvarchar', { name: 'Dieu8', nullable: true })
  dieu8: string | null;

  @Column('nvarchar', { name: 'Dieu9', nullable: true })
  dieu9: string | null;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('bit', { name: 'isDuyet', default: () => '(0)' })
  isDuyet: boolean;

  @Column('bit', { name: 'isXacnhan', default: () => '(0)' })
  isXacnhan: boolean;

  @Column('datetime', { name: 'CreatedDate', default: () => 'getdate()' })
  createdDate: Date;

  @Column('varchar', {
    name: 'CreatedBy',
    length: 50,
    default: () => "'system'",
  })
  createdBy: string;

  @Column('datetime', { name: 'ModifiredDate', default: () => 'getdate()' })
  modifiredDate: Date;

  @Column('varchar', {
    name: 'ModifiredBy',
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblHopdongs,
    { onUpdate: 'CASCADE' },
  )
  @JoinColumn([
    { name: 'IdDoanhNghiep', referencedColumnName: 'idDoanhNghiep' },
  ])
  idDoanhNghiep: TblNhaTuyenDung;
}
