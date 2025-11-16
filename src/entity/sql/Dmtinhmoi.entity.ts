import { Column, Entity, Index, OneToMany } from 'typeorm';
import { Dmxamoi } from './Dmxamoi.entity';

@Index('PK_dmtinhmoi', ['id'], { unique: true })
@Entity('dmtinhmoi', { schema: 'dbo' })
export class Dmtinhmoi {
  @Column('int', { primary: true, name: 'Id' })
  id: number;

  @Column('varchar', { name: 'Code', length: 2 })
  code: string;

  @Column('nvarchar', { name: 'Tentinh', nullable: true, length: 50 })
  tentinh: string | null;

  @Column('varchar', { name: 'Oldcode', nullable: true, length: 20 })
  oldcode: string | null;

  @Column('bit', { name: 'Status', default: () => '(0)' })
  status: boolean;

  @OneToMany(() => Dmxamoi, (dmxamoi) => dmxamoi.idTinh)
  dmxamois: Dmxamoi[];
}
