import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TblHoSoUngVien } from './TblHoSoUngVien.entity';

@Index('PK_tblMsgUngvien', ['id'], { unique: true })
@Entity('tblMsgUngvien', { schema: 'dbo' })
export class TblMsgUngvien {
  @Column('bigint', { primary: true, name: 'Id' })
  id: string;

  @Column('nvarchar', { name: 'Ten', length: 255 })
  ten: string;

  @Column('nvarchar', { name: 'Sohieu', nullable: true, length: 50 })
  sohieu: string | null;

  @Column('datetime', { name: 'Ngaybh', nullable: true })
  ngaybh: Date | null;

  @Column('datetime', { name: 'Ngayhl', nullable: true })
  ngayhl: Date | null;

  @Column('nvarchar', { name: 'Noibh', nullable: true, length: 255 })
  noibh: string | null;

  @Column('nvarchar', { name: 'Tomtat', nullable: true, length: 500 })
  tomtat: string | null;

  @Column('nvarchar', { name: 'Noidung', nullable: true })
  noidung: string | null;

  @Column('nvarchar', { name: 'Noinhan', nullable: true, length: 255 })
  noinhan: string | null;

  @Column('nvarchar', { name: 'noiluutru', nullable: true, length: 500 })
  noiluutru: string | null;

  @Column('nvarchar', { name: 'FilePath', nullable: true, length: 500 })
  filePath: string | null;

  @Column('bit', { name: 'Status' })
  status: boolean;

  @Column('bit', { name: 'isDaxem', default: () => '(0)' })
  isDaxem: boolean;

  @Column('bit', { name: 'isDuyet', default: () => '(0)' })
  isDuyet: boolean;

  @Column('datetime', { name: 'UserDuyet', default: () => 'getdate()' })
  userDuyet: Date;

  @Column('datetime', { name: 'Ngayduyet', default: () => 'getdate()' })
  ngayduyet: Date;

  @Column('bit', { name: 'NotDuyet', default: () => '(0)' })
  notDuyet: boolean;

  @Column('nvarchar', { name: 'Lydotuchoi', nullable: true, length: 500 })
  lydotuchoi: string | null;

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

  @ManyToOne(
    () => TblHoSoUngVien,
    (tblHoSoUngVien) => tblHoSoUngVien.tblMsgUngviens,
    { onUpdate: 'CASCADE' },
  )
  @JoinColumn([{ name: 'IdUngvien', referencedColumnName: 'id' }])
  idUngvien: TblHoSoUngVien;
}
