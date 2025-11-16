import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblHoSoUngVien } from './TblHoSoUngVien.entity';
import { TblNhaTuyenDung } from './TblNhaTuyenDung.entity';

@Index('PK_tblUVDangkyVieclam', ['id'], { unique: true })
@Entity('tblUVDangkyVieclam', { schema: 'dbo' })
export class TblUvDangkyVieclam {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'Id' })
  id: string;

  @Column('int', { name: 'IdNganhUV' })
  idNganhUv: number;

  @Column('int', { name: 'IdVitriMM' })
  idVitriMm: number;

  @Column('bigint', { name: 'IdTuyenDung' })
  idTuyenDung: string;

  @Column('bigint', { name: 'IdPGD', nullable: true })
  idPgd: string | null;

  @Column('nvarchar', { name: 'MotaYeucau', nullable: true, length: 4000 })
  motaYeucau: string | null;

  @Column('nvarchar', { name: 'MotaNangluc', nullable: true, length: 4000 })
  motaNangluc: string | null;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('datetime', { name: 'Ngaydk', default: () => 'getdate()' })
  ngaydk: Date;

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
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.tblUvDangkyVieclams,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdUV', referencedColumnName: 'id' }])
  idUv: TblHoSoUngVien;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblUvDangkyVieclams,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([
    { name: 'IdDoanhNghiep', referencedColumnName: 'idDoanhNghiep' },
  ])
  idDoanhNghiep: TblNhaTuyenDung;
}
