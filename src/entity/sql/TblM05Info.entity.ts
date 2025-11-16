import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { TblM05Plin23 } from './TblM05Plin23.entity';

@Index('PK_tblM05Info', ['id', 'idphieu'], { unique: true })
@Entity('tblM05Info', { schema: 'dbo' })
export class TblM05Info {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('bigint', { primary: true, name: 'Idphieu' })
  idphieu: string;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('varchar', { name: 'Thutu', nullable: true, length: 10 })
  thutu: string | null;

  @Column('nvarchar', { name: 'Chitieu', nullable: true, length: 255 })
  chitieu: string | null;

  @Column('int', { name: 'Soluong', default: () => '(0)' })
  soluong: number;

  @Column('int', { name: 'SoluongDH', default: () => '(0)' })
  soluongDh: number;

  @Column('int', { name: 'SoluongCD', default: () => '(0)' })
  soluongCd: number;

  @Column('int', { name: 'SoluongKhac' })
  soluongKhac: number;

  @Column('bit', { name: 'Status', nullable: true, default: () => '(0)' })
  status: boolean | null;

  @ManyToOne(() => TblM05Plin23, (tblM05Plin23) => tblM05Plin23.tblM05Infos, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn([{ name: 'Idphieu', referencedColumnName: 'idPhieu' }])
  idphieu2: TblM05Plin23;
}
