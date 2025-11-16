import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TtldMau04Chitiet } from './TtldMau04Chitiet.entity';

@Index('PK_ttldMau04baocao', ['idBaocao'], { unique: true })
@Entity('ttldMau04baocao', { schema: 'dbo' })
export class TtldMau04baocao {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'IdBaocao' })
  idBaocao: string;

  @Column('nvarchar', { name: 'SoBaocao', nullable: true, length: 50 })
  soBaocao: string | null;

  @Column('datetime', { name: 'Ngaybaocao', default: () => 'getdate()' })
  ngaybaocao: Date;

  @Column('nvarchar', { name: 'TenBaocao', nullable: true, length: 255 })
  tenBaocao: string | null;

  @Column('nvarchar', { name: 'Noinhan', nullable: true, length: 1000 })
  noinhan: string | null;

  @Column('int', { name: 'Thangbaocao' })
  thangbaocao: number;

  @Column('int', { name: 'Nambaocao' })
  nambaocao: number;

  @Column('int', { name: 'DisplayOrder', default: () => '(0)' })
  displayOrder: number;

  @Column('bit', { name: 'Status' })
  status: boolean;

  @Column('varchar', { name: 'Matinh', length: 2 })
  matinh: string;

  @Column('bit', { name: 'DuyetCapphong', nullable: true })
  duyetCapphong: boolean | null;

  @Column('nvarchar', { name: 'TenLanhdaoPhong', nullable: true, length: 50 })
  tenLanhdaoPhong: string | null;

  @Column('bit', { name: 'Duyettrungtam', nullable: true })
  duyettrungtam: boolean | null;

  @Column('nvarchar', {
    name: 'TenLanhdaoTrungtam',
    nullable: true,
    length: 50,
  })
  tenLanhdaoTrungtam: string | null;

  @Column('bit', { name: 'DuyetQuanly', nullable: true })
  duyetQuanly: boolean | null;

  @Column('nvarchar', { name: 'TenQuanlyPhong', nullable: true, length: 50 })
  tenQuanlyPhong: string | null;

  @Column('bit', { name: 'Duyetcapso', nullable: true })
  duyetcapso: boolean | null;

  @Column('nvarchar', { name: 'TenLanhdaoSo', nullable: true, length: 50 })
  tenLanhdaoSo: string | null;

  @Column('datetime', { name: 'CreatedDate', default: () => 'getdate()' })
  createdDate: Date;

  @Column('varchar', { name: 'CreatedBy', length: 50 })
  createdBy: string;

  @Column('datetime', { name: 'ModifiredDate', default: () => 'getdate()' })
  modifiredDate: Date;

  @Column('nvarchar', { name: 'ModifiredBy', length: 50 })
  modifiredBy: string;

  @OneToMany(
    () => TtldMau04Chitiet,
    (ttldMau04Chitiet) => ttldMau04Chitiet.idBaocao2,
  )
  ttldMau04Chitiets: TtldMau04Chitiet[];
}
