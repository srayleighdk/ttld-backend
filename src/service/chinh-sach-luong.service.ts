import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import {
  CreateChinhSachLuongDto,
  EditChinhSachLuongDto,
  GetChinhSachLuongDto,
} from 'src/common/dto/chinh-sach-luong.dto';
// import { PaginationResponseDto } from 'src/common/dto/common.dto';
import { TblDmChinhsachLuong } from 'src/entity/sql/TblDmChinhSachLuong.entity';
import { UnitOfWork } from 'src/provider/unitOfWork';

@Injectable()
export class ChinhSachLuongService {
  private readonly logger = new Logger(ChinhSachLuongService.name);
  constructor(private readonly unitOfWork: UnitOfWork) {}

  async create(dto: CreateChinhSachLuongDto): Promise<TblDmChinhsachLuong> {
    const repo = this.unitOfWork.TblDmChinhsachLuongRepo();

    const total = await repo.getAll().count();
    const nextId = total + 1;

    // Create a new instance of the entity
    const entity = new TblDmChinhsachLuong();

    // Assign properties from DTO
    Object.assign(entity, {
      Id: nextId,
      ...dto,
      createdDate: new Date(),
      modifiredDate: new Date(),
      createdBy: 'system',
      modifiredBy: 'system',
      status: true,
    });

    // Create using LinqRepository
    return await repo.create(entity);
  }

  // async create(createDto: CreateChinhSachLuongDto) {
  //   // Get max ID
  //   const repository = this.unitOfWork.TblDmChinhsachLuongRepo();
  //   const total = await repository.getAll().count();
  //
  //   const nextId = total + 1;
  //
  //   const now = new Date();
  //
  //   // Create new entity with the next ID
  //   const newRecord = repository.create({
  //     Id: nextId,  // Set the calculated ID
  //     ...createDto,
  //     createdDate: now,
  //     modifiredDate: now,
  //     createdBy: 'System',
  //     modifiredBy: 'System',
  //     status: false // or true based on your needs
  //   });
  //
  //   try {
  //     // Save to database
  //     return newRecord;
  //   } catch (error) {
  //     // Handle potential concurrent insertion errors
  //     if (error.message.includes('duplicate')) {
  //       // Retry with new ID if concurrent insertion occurred
  //       return this.create(createDto);
  //     }
  //     throw error;
  //   }
  // }

  // async findAll(dto: GetChinhSachLuongDto) {
  //   try {
  //     const {
  //       limit,
  //       page,
  //     } = dto;
  //
  //     this.logger.debug('Starting findAll with params:', { limit, page });
  //
  //     const repo = this.unitOfWork.TblDmChinhsachLuongRepo();
  //     const queryBuilder = repo.createQueryBuilder('entity');
  //
  //     const totalQuery = repo.getAll().count();
  //
  //     // Apply search if provided
  //     if (search) {
  //       queryBuilder.where('entity.Ten LIKE :search', { search: `%${search}%` });
  //     }
  //
  //     // Get total count
  //     const total = await queryBuilder.getCount();
  //
  //     // Apply sorting and pagination
  //     const data = await queryBuilder
  //       .orderBy(`entity.${sortBy}`, sortOrder as 'ASC' | 'DESC')
  //       .getMany();
  //
  //     return {
  //       total,
  //       totalQuery,
  //
  //       data: data || []
  //     };
  //
  //   } catch (error) {
  //     this.logger.error('Error in findAll:', error);
  //     throw new InternalServerErrorException(
  //       `Failed to fetch chinh sach luong: ${error.message}`
  //     );
  //   }
  // }

  async findAll(dto: GetChinhSachLuongDto) {
    try {
      let { limit, page } = dto;

      // Ensure that limit and page are valid numbers
      limit = Number(limit) || 10;
      page = Number(page) || 1;

      if (isNaN(limit) || limit <= 0) {
        throw new Error('Limit must be a positive number.');
      }

      if (isNaN(page) || page <= 0) {
        throw new Error('Page must be a positive number.');
      }

      this.logger.debug('Starting findAll with params:', { limit, page });

      const repo = this.unitOfWork.TblDmChinhsachLuongRepo();
      const queryBuilder = repo.createQueryBuilder('entity');

      // Get total count (before pagination)
      const total = await queryBuilder.getCount();

      // Apply pagination
      const data = await this.applyPagination(queryBuilder, limit, page);

      return {
        total,
        data: data || [],
      };
    } catch (error) {
      this.logger.error('Error in findAll:', error);
      throw new InternalServerErrorException(
        `Failed to fetch chinh sach luong: ${error.message}`,
      );
    }
  }

  // Helper function to apply pagination
  private async applyPagination(queryBuilder, limit: number, page: number) {
    return await queryBuilder
      .skip((page - 1) * limit) // Calculates the offset based on page and limit
      .take(limit) // Limits the number of results
      .getMany();
  }

  // // Alternative approach using raw query if needed
  // async findAllRaw(dto: GetChinhSachLuongDto) {
  //   try {
  //     const {
  //       page = 1,
  //       pageSize = 10,
  //       search = '',
  //       sortBy = 'Id',
  //       sortOrder = 'ASC'
  //     } = dto;
  //
  //     const repo = this.unitOfWork.TblDmChinhsachLuongRepo();
  //     const skip = (page - 1) * pageSize;
  //
  //     let query = `
  //       SELECT *
  //       FROM [dbo].[tblDmChinhsachLuong]
  //       ${search ? `WHERE Ten LIKE @search` : ''}
  //       ORDER BY ${sortBy} ${sortOrder}
  //       OFFSET ${skip} ROWS
  //       FETCH NEXT ${pageSize} ROWS ONLY
  //     `;
  //
  //     const queryBuilder = repo.createQueryBuilder('entity');
  //
  //     if (search) {
  //       queryBuilder.setParameter('search', `%${search}%`);
  //     }
  //
  //     const data = await queryBuilder.execute(query);
  //     const totalQuery = `SELECT COUNT(*) as total FROM [dbo].[tblDmChinhsachLuong] ${search ? `WHERE Ten LIKE @search` : ''}`;
  //     const totalResult = await queryBuilder.execute(totalQuery);
  //     const total = totalResult[0].total;
  //
  //     return {
  //       currentPage: page,
  //       pageSize: pageSize,
  //       total,
  //       data: data || []
  //     };
  //
  //   } catch (error) {
  //     this.logger.error('Error in findAllRaw:', error);
  //     throw new InternalServerErrorException(
  //       `Failed to fetch chinh sach luong: ${error.message}`
  //     );
  //   }
  // }

  async findOne(id: number): Promise<TblDmChinhsachLuong> {
    const repo = this.unitOfWork.TblDmChinhsachLuongRepo();
    return await repo.getById(id).toPromise();
  }

  async update(
    id: number,
    dto: EditChinhSachLuongDto,
  ): Promise<TblDmChinhsachLuong> {
    const repo = this.unitOfWork.TblDmChinhsachLuongRepo();

    // First find the existing entity
    const existingEntity = await this.findOne(id);

    if (!existingEntity) {
      throw new Error('Entity not found');
    }

    // Update the entity
    Object.assign(existingEntity, {
      ...dto,
      modifiredDate: new Date(),
      modifiredBy: 'system',
    });

    // Update using LinqRepository
    return await repo.update(existingEntity);
  }

  async delete(id: number): Promise<boolean> {
    const repo = this.unitOfWork.TblDmChinhsachLuongRepo();
    return await repo.delete(id);
  }

  async exportById(id: number): Promise<TblDmChinhsachLuong> {
    return await this.findOne(id);
  }
}
