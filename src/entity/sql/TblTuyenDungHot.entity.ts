import { Column, Entity, Index, JoinColumn, OneToOne } from 'typeorm';
import { TblTuyenDung } from './TblTuyenDung.entity';

@Index('PK_tblTuyenDungHot', ['idTuyenDung'], { unique: true })
@Entity('tblTuyenDungHot', { schema: 'dbo' })
export class TblTuyenDungHot {
  @Column('bigint', { primary: true, name: 'IdTuyenDung' })
  idTuyenDung: string;

  @Column('bigint', { name: 'IdDoanhNghiep' })
  idDoanhNghiep: string;

  @Column('nvarchar', { name: 'Tieude', nullable: true, length: 255 })
  tieude: string | null;

  @Column('int', { name: 'SoLuong', default: () => '(0)' })
  soLuong: number;

  @Column('varchar', { name: 'IdBacHoc', length: 4, default: () => "'KXD'" })
  idBacHoc: string;

  @Column('int', { name: 'Idchucdanh', nullable: true })
  idchucdanh: number | null;

  @Column('nvarchar', { name: 'Vitri', nullable: true, length: 255 })
  vitri: string | null;

  @Column('int', { name: 'IdNganhnghe', nullable: true })
  idNganhnghe: number | null;

  @Column('int', { name: 'IdMucLuong', nullable: true })
  idMucLuong: number | null;

  @Column('varchar', { name: 'idKinhnghiem', nullable: true, length: 4 })
  idKinhnghiem: string | null;

  @Column('varchar', { name: 'idKynang', nullable: true, length: 4 })
  idKynang: string | null;

  @Column('nvarchar', { name: 'Noilamviec', nullable: true, length: 255 })
  noilamviec: string | null;

  @Column('datetime', {
    name: 'NgayHetNhanHoSo',
    nullable: true,
    default: () => 'getdate()',
  })
  ngayHetNhanHoSo: Date | null;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('bit', { name: 'isGap', default: () => '(0)' })
  isGap: boolean;

  @Column('bit', { name: 'isHot', default: () => '(0)' })
  isHot: boolean;

  @Column('bit', { name: 'isHapdan', default: () => '(0)' })
  isHapdan: boolean;

  @Column('nvarchar', { name: 'Motacongviec', nullable: true, length: 4000 })
  motacongviec: string | null;

  @Column('nvarchar', { name: 'Ghichu', nullable: true, length: 255 })
  ghichu: string | null;

  @Column('nvarchar', { name: 'ImagePath', nullable: true, length: 255 })
  imagePath: string | null;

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

  @OneToOne(
    () => TblTuyenDung,
    (tblTuyenDung) => tblTuyenDung.tblTuyenDungHot,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdTuyenDung', referencedColumnName: 'idTuyenDung' }])
  idTuyenDung2: TblTuyenDung;
}
