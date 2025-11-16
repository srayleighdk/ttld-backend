import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblNhaTuyenDung } from './TblNhaTuyenDung.entity';
import { TblDmPhienGiaoDich } from './TblDmPhienGiaoDich.entity';

@Index('PK_tblTuyenDungInvite', ['idInvite'], { unique: true })
@Entity('tblTuyenDungInvite', { schema: 'dbo' })
export class TblTuyenDungInvite {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'IdInvite' })
  idInvite: string;

  @Column('int', { name: 'Soluong' })
  soluong: number;

  @Column('datetime', { name: 'Ngaygui', default: () => 'getdate()' })
  ngaygui: Date;

  @Column('datetime', { name: 'NgayPGD', default: () => 'getdate()' })
  ngayPgd: Date;

  @Column('nvarchar', { name: 'Noidung', nullable: true })
  noidung: string | null;

  @Column('nvarchar', { name: 'Email', nullable: true, length: 255 })
  email: string | null;

  @Column('bit', { name: 'Duyet', default: () => '(0)' })
  duyet: boolean;

  @Column('int', { name: 'Status', default: () => '(0)' })
  status: number;

  @Column('bit', { name: 'IsThamgia', default: () => '(0)' })
  isThamgia: boolean;

  @Column('int', { name: 'DisplayOrder', default: () => '(0)' })
  displayOrder: number;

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

  @Column('nvarchar', { name: 'Filemail', nullable: true, length: 255 })
  filemail: string | null;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblTuyenDungInvites,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([
    { name: 'IdDoanhNghiep', referencedColumnName: 'idDoanhNghiep' },
  ])
  idDoanhNghiep: TblNhaTuyenDung;

  @ManyToOne(
    () => TblDmPhienGiaoDich,
    (tblDmPhienGiaoDich) => tblDmPhienGiaoDich.tblTuyenDungInvites,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdPhienGD', referencedColumnName: 'id' }])
  idPhienGd: TblDmPhienGiaoDich;
}
