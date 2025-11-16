import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblDKySgd } from './TblDKySgd.entity';

@Index('PK_tblDNPhongVan', ['id'], { unique: true })
@Entity('tblDNPhongVan', { schema: 'dbo' })
export class TblDnPhongVan {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'Id' })
  id: string;

  @Column('int', { name: 'IdPGD' })
  idPgd: number;

  @Column('bigint', { name: 'IdDoanhnghiep' })
  idDoanhnghiep: string;

  @Column('bigint', { name: 'IdUngvien' })
  idUngvien: string;

  @Column('datetime', { name: 'NgayPV', default: () => 'getdate()' })
  ngayPv: Date;

  @Column('varchar', { name: 'GioPV', length: 8 })
  gioPv: string;

  @Column('int', { name: 'ThoigianPV', default: () => '(30)' })
  thoigianPv: number;

  @Column('nvarchar', { name: 'DiachiNguoiPV', nullable: true, length: 255 })
  diachiNguoiPv: string | null;

  @Column('nvarchar', { name: 'TenNguoiPV', nullable: true, length: 255 })
  tenNguoiPv: string | null;

  @Column('nvarchar', { name: 'EmailNguoiPV', nullable: true, length: 255 })
  emailNguoiPv: string | null;

  @Column('varchar', { name: 'DienthoaiNguoiPV', nullable: true, length: 50 })
  dienthoaiNguoiPv: string | null;

  @Column('nvarchar', { name: 'Noidung', nullable: true })
  noidung: string | null;

  @Column('bit', { name: 'isDuyet', default: () => '(0)' })
  isDuyet: boolean;

  @Column('bit', { name: 'isOnline', default: () => '(0)' })
  isOnline: boolean;

  @Column('nvarchar', { name: 'PhanmemPV', nullable: true, length: 255 })
  phanmemPv: string | null;

  @Column('nvarchar', { name: 'LinkOnline', nullable: true, length: 255 })
  linkOnline: string | null;

  @Column('int', { name: 'IdKetqua', default: () => '(0)' })
  idKetqua: number;

  @Column('datetime', { name: 'CreatedDate', default: () => 'getdate()' })
  createdDate: Date;

  @Column('varchar', {
    name: 'CreatedBy',
    nullable: true,
    length: 50,
    default: () => "'system'",
  })
  createdBy: string | null;

  @Column('datetime', { name: 'ModifiredDate', default: () => 'getdate()' })
  modifiredDate: Date;

  @Column('varchar', {
    name: 'ModifiredBy',
    nullable: true,
    length: 50,
    default: () => "'system'",
  })
  modifiredBy: string | null;

  @ManyToOne(() => TblDKySgd, (tblDKySgd) => tblDKySgd.tblDnPhongVans, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'IdDangky', referencedColumnName: 'id' }])
  idDangky: TblDKySgd;
}
