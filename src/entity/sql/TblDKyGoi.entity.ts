import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TblNhaTuyenDung } from './TblNhaTuyenDung.entity';

@Index('PK_tblDKyGoi', ['id'], { unique: true })
@Entity('tblDKyGoi', { schema: 'dbo' })
export class TblDKyGoi {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'Id' })
  id: string;

  @Column('int', { name: 'IdGoi', default: () => '(1)' })
  idGoi: number;

  @Column('varchar', { name: 'Masothue', nullable: true, length: 20 })
  masothue: string | null;

  @Column('datetime', { name: 'Ngaydk', default: () => 'getdate()' })
  ngaydk: Date;

  @Column('datetime', { name: 'Ngayhethan', default: () => 'getdate()' })
  ngayhethan: Date;

  @Column('numeric', {
    name: 'Sotien',
    precision: 18,
    scale: 0,
    default: () => '(0)',
  })
  sotien: number;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @Column('bit', { name: 'Danop', default: () => '(0)' })
  danop: boolean;

  @Column('datetime', { name: 'NgayNop', default: () => 'getdate()' })
  ngayNop: Date;

  @Column('nvarchar', { name: 'Manoptien', nullable: true, length: 4000 })
  manoptien: string | null;

  @ManyToOne(
    () => TblNhaTuyenDung,
    (tblNhaTuyenDung) => tblNhaTuyenDung.tblDKyGois,
    { onDelete: 'CASCADE', onUpdate: 'CASCADE' },
  )
  @JoinColumn([
    { name: 'IdDoanhnghiep', referencedColumnName: 'idDoanhNghiep' },
  ])
  idDoanhnghiep: TblNhaTuyenDung;
}
