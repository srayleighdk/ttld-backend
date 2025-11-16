import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('_app', { schema: 'dbo' })
export class App {
  @Column('int', { name: 'IdOrder' })
  idOrder: number;

  @PrimaryColumn('varchar', { name: 'IdMenu', length: 50 })
  idMenu: string;

  @Column('int', { name: 'DisplayOrder' })
  displayOrder: number;

  @Column('varchar', { name: 'ParentId', nullable: true, length: 50 })
  parentId: string | null;

  @Column('nvarchar', { name: 'Description', length: 120 })
  description: string;
}
