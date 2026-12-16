import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { generateSlug } from '@/common/utils/slug.util';
import { StorageService } from '@/shared/storage/storage.service';
import type { CreateBrandDto } from './dto/create-brand.dto';
import type { QueryBrandDto } from './dto/query-brand.dto';
import { Brand } from './models/brand.model';

@Injectable()
export class BrandsService {
  constructor(
    @InjectModel(Brand) private readonly brandModel: typeof Brand,
    private readonly storageService: StorageService,
  ) {}

  async create(dto: CreateBrandDto, logo?: any) {
    const exists = await this.brandModel.findOne({ where: { name: dto.name } });
    if (exists) {
      throw new UnprocessableEntityException({
        message: 'Brand already exists',
        errors: [
          { field: 'name', message: 'A brand with this name already exists' },
        ],
      });
    }

    const uploaded = logo && (await this.storageService.upload('brands', logo));

    try {
      const brand = await this.brandModel.create({
        name: dto.name,
        logo: uploaded ? uploaded.url : null,
        is_active: dto.is_active ?? true,
      });

      void brand.update({
        slug: generateSlug(brand.name, brand.id),
      });

      return { message: 'Brand created successfully', data: brand };
    } catch (error) {
      if (uploaded) await this.storageService.remove(uploaded.key);
      throw error;
    }
  }

  async findAll(query: QueryBrandDto) {
    const { page, limit, search, status } = query;

    const where: any = {};

    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    } else if (status === 'active') {
      where.is_active = true;
    } else if (status === 'inactive') {
      where.is_active = false;
    }

    const { rows, count } = await this.brandModel.findAndCountAll({
      where,
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Brands fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  async findOne(id: string) {
    const brand = await this.brandModel.findOne({
      where: { id: Number(id) },
    });
    if (!brand) throw new NotFoundException('Brand not found');
    return { message: 'Single Brand fetched successfully', data: brand };
  }

  async update(id: number, dto: CreateBrandDto, logo?: any) {
    const brand = await this.brandModel.findByPk(id);
    if (!brand) throw new NotFoundException('Brand not found');

    const oldLogo = brand.logo;
    const uploaded = logo && (await this.storageService.upload('brands', logo));

    await brand.update({
      name: dto.name ?? brand.name,
      logo: uploaded ? uploaded.url : oldLogo,
    });

    if (uploaded && oldLogo) void this.storageService.remove(oldLogo);

    return { message: 'Brand updated successfully', data: brand };
  }

  async remove(id: number) {
    const brand = await this.brandModel.findByPk(id);

    if (!brand) throw new NotFoundException('Brand not found');

    await brand.destroy();

    if (brand.logo) {
      await this.storageService.remove(brand.logo);
    }

    return {
      message: 'Brand deleted successfully',
      data: null,
    };
  }
}
