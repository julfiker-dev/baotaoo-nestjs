import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import {
  buildCategoryTree,
  type TreeNode,
} from '@/common/utils/category-tree.util';
import { Brand } from '@/modules/brands/models/brand.model';
import { Category } from '@/modules/categories/models/category.model';
import { Product } from '@/modules/products/models/product.model';

export enum OptionType {
  BRAND = 'brand',
  CATEGORY = 'category',
}

type CategoryRow = { id: number; name: string; parent_id: number | null };

export type CategoryOption = {
  label: string;
  value: number;
  children: CategoryOption[];
};

@Injectable()
export class CommonService {
  constructor(
    @InjectModel(Brand) private readonly brandModel: typeof Brand,
    @InjectModel(Category) private readonly categoryModel: typeof Category,
    @InjectModel(Product) private readonly productModel: typeof Product,
  ) {}

  async findOptions(type: OptionType) {
    if (type === OptionType.BRAND) {
      const brands = await this.brandModel.findAll({
        attributes: [
          ['name', 'label'],
          ['id', 'value'],
        ],
        order: [['created_at', 'DESC']],
        raw: true,
      });

      return { message: 'Brands fetched successfully', data: brands };
    }

    const categories = await this.categoryModel.findAll({
      attributes: ['id', 'name', 'parent_id'],
      order: [['created_at', 'DESC']],
      raw: true,
    });

    const toOption = (node: TreeNode<CategoryRow>): CategoryOption => ({
      label: node.name,
      value: node.id,
      children: node.children.map(toOption),
    });

    return {
      message: 'Categories fetched successfully',
      data: buildCategoryTree(categories as CategoryRow[]).map(toOption),
    };
  }

  async relatedProductSearch(search = '') {
    const term = search.trim();
    const products = await this.productModel.findAll({
      attributes: ['id', 'name'],
      where: term
        ? {
            [Op.or]: [
              { name: { [Op.like]: `%${term}%` } },
              ...(/^\d+$/.test(term) ? [{ id: Number(term) }] : []),
            ],
          }
        : {},
      order: [['created_at', 'DESC']],
    });

    return { message: 'Products fetched successfully', data: products };
  }
}
