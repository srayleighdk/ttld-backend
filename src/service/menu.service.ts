import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UnitOfWork } from 'src/provider/unitOfWork';
import { TbMenuAdmin } from 'src/entity/sql/TbMenuAdmin.entity';
import { groupAndSortMenu, transformInputToMenu } from 'src/utils/common.utils';
import { TbMenuApplication } from 'src/entity/sql/TbMenuApplication.entity';
import { AuthService } from './auth.service';

@Injectable()
export class MenuServices {
  constructor(
    private readonly uow: UnitOfWork,
    private readonly authService: AuthService,
  ) {}

  async GetMenuAdmin(): Promise<any> {
    let query = this.uow
      .TbMenuAdminRepo()
      .getAll()
      .orderBy((x) => x.displayOrder);

    const total = await query.count();
    const docs: TbMenuAdmin[] = await query;

    const data = transformInputToMenu(docs);
    const convertTitles = (items) => {
      items.forEach((item) => {
        item.description = item.title;
        delete item.title;
        if (item.children && item.children.length > 0) {
          convertTitles(item.children);
        }
      });
    };
    convertTitles(data);
    return { data, total };
  }

  //Menu Application
  // async GetMenuApplication(): Promise<any> {
  //   let query = this.uow
  //     .TbMenuApplicationRepo()
  //     .getAll()
  //     // .where((x) => x.showOnline)
  //     // .equal(1)
  //     .orderBy((x) => x.idOrder);

  //   const total = await query.count();
  //   const docs: TbMenuApplication[] = await query;

  //   const data = groupAndSortMenu(docs);
  //   return { data: data, total };
  // }
  async GetMenuApplication(author): Promise<any> {
    const _author = await this.authService.GetDetailUser(author.user_id);
    if (!_author) {
      throw new HttpException('USER NOT FOUND', HttpStatus.NOT_FOUND);
    }
    const username = _author?.userName;
    const qb = this.uow
      .TbMenuApplicationRepo()
      .createQueryBuilder('menu')
      .where('menu.Status = 1')
      .andWhere('menu.ShowOnline = 1')
      .andWhere(
        `menu.IdMenu IN (
      SELECT perm.IdMenu FROM tbUserPermission perm
      WHERE perm.UserName = :username AND perm.ExecuteSelect = 1
    )`,
        { username },
      )
      .orderBy('COALESCE(menu.IdOrder, menu.DisplayOrder)', 'ASC')
      .addOrderBy('menu.IdOrder', 'ASC')
      .addOrderBy('menu.DisplayOrder', 'ASC');

    const docs = await qb.getMany();
    const total = docs.length;

    const data = groupAndSortMenu(docs);
    return { data, total };
  }
}
