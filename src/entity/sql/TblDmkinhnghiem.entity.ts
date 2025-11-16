import { Column, Entity, Index, OneToMany, PrimaryColumn } from 'typeorm';
import { TblTuyenDung } from './TblTuyenDung.entity';

@Index('PK_tblDmkinhnghiem', ['id'], { unique: true })
@Entity('tblDmkinhnghiem', { schema: 'dbo' })
export class TblDmkinhnghiem {
  @PrimaryColumn('varchar', { primary: true, name: 'id', length: 4 })
  id: string;

  @Column('nvarchar', { name: 'ten', length: 128 })
  ten: string;

  @Column('int', { name: 'DisplayOrder', default: () => '(1)' })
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

  @Column('bit', { name: 'Status', default: () => '(1)' })
  status: boolean;

  @OneToMany(() => TblTuyenDung, (tblTuyenDung) => tblTuyenDung.idKinhnghiem)
  tblTuyenDungs: TblTuyenDung[];
}
