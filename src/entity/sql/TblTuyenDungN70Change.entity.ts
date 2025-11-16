import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TblTuyendungN70Dk } from './TblTuyendungN70Dk.entity';

@Index('PK_tblTuyenDungN70Change', ['idTuyenDung', 'idLuotTuyendung'], {
  unique: true,
})
@Entity('tblTuyenDungN70Change', { schema: 'dbo' })
export class TblTuyenDungN70Change {
  @Column('bigint', { primary: true, name: 'IdTuyenDung' })
  idTuyenDung: string;

  @Column('int', { primary: true, name: 'IdLuotTuyendung' })
  idLuotTuyendung: number;

  @Column('int', { name: 'idLoaichucdanh' })
  idLoaichucdanh: number;

  @Column('int', { name: 'ma_chuc_danh' })
  maChucDanh: number;

  @Column('int', { name: 'Soluong', default: () => '(0)' })
  soluong: number;

  @Column('int', { name: 'Soluongduyet', default: () => '(0)' })
  soluongduyet: number;

  @Column('int', { name: 'ma_thoigian', nullable: true })
  maThoigian: number | null;

  @Column('varchar', { name: 'idHinhthuc', nullable: true, length: 2 })
  idHinhthuc: string | null;

  @Column('nvarchar', { name: 'Diadiem', nullable: true, length: 500 })
  diadiem: string | null;

  @Column('nvarchar', { name: 'Motacongviec', nullable: true, length: 4000 })
  motacongviec: string | null;

  @Column('varchar', { name: 'IdBacHoc', length: 4, default: () => "'KXD'" })
  idBacHoc: string;

  @Column('varchar', { name: 'IdKinhNghiem', nullable: true, length: 4 })
  idKinhNghiem: string | null;

  @Column('int', { name: 'IdDoTuoi', nullable: true })
  idDoTuoi: number | null;

  @Column('int', { name: 'YeuCauGioiTinh', nullable: true })
  yeuCauGioiTinh: number | null;

  @Column('int', { name: 'IdNganhnghe', nullable: true })
  idNganhnghe: number | null;

  @Column('int', { name: 'IdMucLuong', nullable: true })
  idMucLuong: number | null;

  @Column('nvarchar', { name: 'Yeucaukhac', nullable: true, length: 4000 })
  yeucaukhac: string | null;

  @Column('nvarchar', { name: 'Lydo', nullable: true, length: 4000 })
  lydo: string | null;

  @Column('int', { name: 'DisplayOrder', default: () => '(0)' })
  displayOrder: number;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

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
    () => TblTuyendungN70Dk,
    (tblTuyendungN70Dk) => tblTuyendungN70Dk.tblTuyenDungN70Changes,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdTuyenDung', referencedColumnName: 'idTuyenDung' }])
  idTuyenDung2: TblTuyendungN70Dk;
}
