import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { buildCategoryTree } from '@/common/utils/category-tree.util';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { generateSlug } from '@/common/utils/slug.util';
import { StorageService } from '@/shared/storage/storage.service';
import type { CreateCategoryDto } from './dto/create-category.dto';
import type { QueryCategoryDto } from './dto/query-category.dto';
import { Category } from './models/category.model';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category) private readonly categoryModel: typeof Category,
    private readonly storageService: StorageService,
  ) {}

  async create(dto: CreateCategoryDto, image?: any) {
    const parentId = dto.parent_id ? Number(dto.parent_id) : null;

    const uploaded =
      image && (await this.storageService.upload('categories', image));

    console.log(dto);

    try {
      const category = await this.categoryModel.create({
        name: dto.name,
        parent_id: parentId,
        image: uploaded ? uploaded.url : null,
        is_active: dto.is_active ?? true,
      });

      void category.update({
        slug: generateSlug(category.name, category.id),
      });

      return { message: 'Category created successfully', data: category };
    } catch (error) {
      if (uploaded) await this.storageService.remove(uploaded.key);
      throw error;
    }
  }

  async findAll(query: QueryCategoryDto) {
    const { page, limit, search, status, permission_type } = query;

    const where: any = {};

    if (permission_type === 'admin') {
      if (search) {
        where.name = { [Op.like]: `%${search}%` };
      } else if (status === 'active') {
        where.is_active = true;
      } else if (status === 'inactive') {
        where.is_active = false;
      }
    } else {
      where.is_active = true;
    }

    const { rows, count } = await this.categoryModel.findAndCountAll({
      where,
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Categories fetched successfully',
      data: buildCategoryTree(rows.map((row) => row.get({ plain: true }))),
      meta: paginationMeta(page, limit, count),
    };
  }

  async findOne(id: string) {
    const category = await this.categoryModel.findOne({
      where: { id: Number(id) },
      include: [{ model: Category, as: 'children' }],
    });
    if (!category) throw new NotFoundException('Category not found');
    return { message: 'Single Category fetched successfully', data: category };
  }

  async update(id: number, dto: CreateCategoryDto, image?: any) {
    const category = await this.categoryModel.findByPk(id);
    if (!category) throw new NotFoundException('Category not found');

    const oldImage = category.image;
    const uploaded =
      image && (await this.storageService.upload('categories', image));

    await category.update({
      name: dto.name ?? category.name,
      image: uploaded ? uploaded.url : oldImage,
      is_active: dto.is_active,
    });

    if (uploaded && oldImage) {
      void this.storageService.remove(oldImage);
    }

    return { message: 'Category updated successfully', data: category };
  }

  async remove(id: number) {
    const category = await this.categoryModel.findByPk(id);

    if (!category) throw new NotFoundException('Category not found');

    const children = await this.categoryModel.count({
      where: { parent_id: id },
    });
    if (children) {
      throw new UnprocessableEntityException({
        message: 'Category has subcategories',
        errors: [{ field: 'id', message: 'Delete its subcategories first' }],
      });
    }

    await category.destroy();

    if (category.image) {
      await this.storageService.remove(category.image);
    }

    return {
      message: 'Category deleted successfully',
      data: null,
    };
  }
}
