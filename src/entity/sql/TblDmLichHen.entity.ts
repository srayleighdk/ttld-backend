import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblDmLoaiLichHen } from './TblDmLoaiLichHen.entity';

@Index('PK_tblDmLichHen', ['idLichHen'], { unique: true })
@Entity('tblDmLichHen', { schema: 'dbo' })
export class TblDmLichHen {
  @PrimaryGeneratedColumn({ type: 'int', name: 'IdLichHen' })
  idLichHen: number;

  @Column('bigint', { name: 'IdUngVien' })
  idUngVien: string;

  @Column('bigint', { name: 'IdTuyenDung' })
  idTuyenDung: string;

  @Column('bigint', { name: 'IdDoanhNghiep' })
  idDoanhNghiep: string;

  @Column('int', { name: 'IdChapNoi' })
  idChapNoi: number;

  @Column('datetime', { name: 'NgayHen', default: () => 'getdate()' })
  ngayHen: Date;

  @Column('varchar', { name: 'GioBatDau', length: 8 })
  gioBatDau: string;

  @Column('nvarchar', { name: 'GioKetThuc', length: 255 })
  gioKetThuc: string;

  @Column('nvarchar', { name: 'GhiChu', length: 255 })
  ghiChu: string;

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

  @Column('int', { name: 'DisplayOrder', nullable: true })
  displayOrder: number | null;

  @Column('bit', { name: 'Status', default: () => '(1)' })
  status: boolean;

  @Column('int', { name: 'IdKetQua', nullable: true })
  idKetQua: number | null;

  @Column('nvarchar', { name: 'LyDo', nullable: true, length: 255 })
  lyDo: string | null;

  @Column('bit', { name: 'SentEmail', default: () => '(0)' })
  sentEmail: boolean;

  @ManyToOne(
    () => TblDmLoaiLichHen,
    (tblDmLoaiLichHen) => tblDmLoaiLichHen.tblDmLichHens,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdLoaiLich', referencedColumnName: 'idLoaiLich' }])
  idLoaiLich: TblDmLoaiLichHen;
}
