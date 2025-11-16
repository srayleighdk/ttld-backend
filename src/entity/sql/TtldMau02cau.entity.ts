import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TtldMau02cauChitiet } from './TtldMau02cauChitiet.entity';

@Index('PK_ttldMau02cau', ['idphieu'], { unique: true })
@Entity('ttldMau02cau', { schema: 'dbo' })
export class TtldMau02cau {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'Idphieu' })
  idphieu: string;

  @Column('datetime', { name: 'Ngaylap', default: () => 'getdate()' })
  ngaylap: Date;

  @Column('varchar', { name: 'Madk', length: 20 })
  madk: string;

  @Column('bigint', { name: 'IdDoanhnghiep' })
  idDoanhnghiep: string;

  @Column('varchar', { name: 'MasoDN', nullable: true, length: 50 })
  masoDn: string | null;

  @Column('nvarchar', { name: 'TenDN', length: 255 })
  tenDn: string;

  @Column('nvarchar', { name: 'TenGD', length: 50 })
  tenGd: string;

  @Column('varchar', { name: 'IdLHDN', nullable: true, length: 3 })
  idLhdn: string | null;

  @Column('int', { name: 'idKhuCN', nullable: true })
  idKhuCn: number | null;

  @Column('nvarchar', { name: 'DiachiDN', nullable: true, length: 255 })
  diachiDn: string | null;

  @Column('varchar', { name: 'IdNKT', nullable: true, length: 4 })
  idNkt: string | null;

  @Column('bit', { name: 'chkNL', nullable: true })
  chkNl: boolean | null;

  @Column('bit', { name: 'chkCN', nullable: true })
  chkCn: boolean | null;

  @Column('bit', { name: 'chkSXPP', nullable: true })
  chkSxpp: boolean | null;

  @Column('bit', { name: 'chkVTKB', nullable: true })
  chkVtkb: boolean | null;

  @Column('bit', { name: 'chkTTTT', nullable: true })
  chkTttt: boolean | null;

  @Column('bit', { name: 'chkBDS', nullable: true })
  chkBds: boolean | null;

  @Column('bit', { name: 'chkDVHC', nullable: true })
  chkDvhc: boolean | null;

  @Column('bit', { name: 'chkYT', nullable: true })
  chkYt: boolean | null;

  @Column('bit', { name: 'chkBBL', nullable: true })
  chkBbl: boolean | null;

  @Column('bit', { name: 'chkTHUE', nullable: true })
  chkThue: boolean | null;

  @Column('bit', { name: 'chkKK', nullable: true })
  chkKk: boolean | null;

  @Column('bit', { name: 'chkXD', nullable: true })
  chkXd: boolean | null;

  @Column('bit', { name: 'chkCCN', nullable: true })
  chkCcn: boolean | null;

  @Column('bit', { name: 'chkDVLT', nullable: true })
  chkDvlt: boolean | null;

  @Column('bit', { name: 'chkTCNH', nullable: true })
  chkTcnh: boolean | null;

  @Column('bit', { name: 'chkKHCN', nullable: true })
  chkKhcn: boolean | null;

  @Column('bit', { name: 'chkGD', nullable: true })
  chkGd: boolean | null;

  @Column('bit', { name: 'chkNT', nullable: true })
  chkNt: boolean | null;

  @Column('bit', { name: 'chkHDXH', nullable: true })
  chkHdxh: boolean | null;

  @Column('bit', { name: 'chkDV', nullable: true })
  chkDv: boolean | null;

  @Column('bit', { name: 'chkHDQT', nullable: true })
  chkHdqt: boolean | null;

  @Column('nvarchar', { name: 'Sanphamchinh', nullable: true, length: 255 })
  sanphamchinh: string | null;

  @Column('int', { name: 'IdQuymo', default: () => '(1)' })
  idQuymo: number;

  @Column('int', { name: 'Socantuyen6t', default: () => '(0)' })
  socantuyen6t: number;

  @Column('nvarchar', { name: 'Nguoithuthap', nullable: true, length: 50 })
  nguoithuthap: string | null;

  @Column('nvarchar', { name: 'Nguoicungcaptin', nullable: true, length: 50 })
  nguoicungcaptin: string | null;

  @Column('varchar', { name: 'Dienthoai', nullable: true, length: 30 })
  dienthoai: string | null;

  @Column('nvarchar', { name: 'Email', nullable: true, length: 255 })
  email: string | null;

  @Column('int', { name: 'DisplayOrder', default: () => '(0)' })
  displayOrder: number;

  @Column('datetime', { name: 'CreatedDate', default: () => 'getdate()' })
  createdDate: Date;

  @Column('varchar', { name: 'CreatedBy', length: 50 })
  createdBy: string;

  @Column('datetime', { name: 'ModifiredDate', default: () => 'getdate()' })
  modifiredDate: Date;

  @Column('nvarchar', { name: 'ModifiredBy', length: 50 })
  modifiredBy: string;

  @Column('bit', { name: 'Status', default: () => '(1)' })
  status: boolean;

  @Column('varchar', { name: 'Matinh', nullable: true, length: 2 })
  matinh: string | null;

  @Column('varchar', { name: 'Mahuyen', nullable: true, length: 5 })
  mahuyen: string | null;

  @Column('varchar', { name: 'Maxa', nullable: true, length: 8 })
  maxa: string | null;

  @Column('bigint', { name: 'IdM01T11', nullable: true })
  idM01T11: string | null;

  @Column('int', { name: 'IdTinh', default: () => '(0)' })
  idTinh: number;

  @Column('int', { name: 'IdXa', default: () => '(0)' })
  idXa: number;

  @Column('nvarchar', {
    name: 'Thonpho',
    nullable: true,
    length: 255,
    default: () => "N''",
  })
  thonpho: string | null;

  @OneToMany(
    () => TtldMau02cauChitiet,
    (ttldMau02cauChitiet) => ttldMau02cauChitiet.idphieu2,
  )
  ttldMau02cauChitiets: TtldMau02cauChitiet[];
}
