import type { INestApplicationContext, Logger } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { discountPrice, generateSlug } from '@/common/utils/slug.util';
import { Brand } from '@/modules/brands/models/brand.model';
import { Category } from '@/modules/categories/models/category.model';
import { StockStatus } from '@/modules/products/product.constants';
import { Product } from '@/modules/products/models/product.model';
import { ProductImage } from '@/modules/products/models/product-image.model';
import { brands, categories, products } from './catalog.data';

/** Every table that holds category, brand or product data (children first). */
const CATALOG_TABLES = [
  'product_categories',
  'product_images',
  'product_related',
  'product_variation_values',
  'product_variants',
  'product_variations',
  'products',
  'brands',
  'categories',
];

/** Deletes ALL categories, brands and products (and their images/variants). Refuses in production. */
export async function resetCatalog(app: INestApplicationContext, logger: Logger) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to reset catalog data in production');
  }
  const sequelize = app.get(Sequelize);
  await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
  try {
    for (const table of CATALOG_TABLES) {
      await sequelize.query(`TRUNCATE TABLE \`${table}\``);
    }
  } finally {
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
  }
  logger.log('Catalog reset: categories, brands and products deleted');
}

/**
 * Idempotent: seeds categories → brands → products in that order.
 * Rows that already exist (matched by name) are skipped, so it is safe to run more than once.
 */
export async function seedCatalog(app: INestApplicationContext, logger: Logger, adminId: number | null) {
  const categoryModel = app.get<typeof Category>(getModelToken(Category));
  const brandModel = app.get<typeof Brand>(getModelToken(Brand));
  const productModel = app.get<typeof Product>(getModelToken(Product));
  const imageModel = app.get<typeof ProductImage>(getModelToken(ProductImage));

  // 1. Categories (parents first, then their children)
  const categoryIds = new Map<string, number>();
  const findOrCreateCategory = async (name: string, image: string, parentId: number | null) => {
    let category = await categoryModel.findOne({ where: { name, parent_id: parentId } });
    if (!category) {
      category = await categoryModel.create({ name, image, parent_id: parentId });
      await category.update({ slug: generateSlug(name, category.id) });
      logger.log(`Category created: ${name}`);
    }
    categoryIds.set(name, category.id);
    return category.id;
  };

  for (const parent of categories) {
    const parentId = await findOrCreateCategory(parent.name, parent.image, null);
    for (const child of parent.children ?? []) {
      await findOrCreateCategory(child.name, child.image, parentId);
    }
  }

  // 2. Brands
  const brandIds = new Map<string, number>();
  for (const { name, logo } of brands) {
    let brand = await brandModel.findOne({ where: { name } });
    if (!brand) {
      brand = await brandModel.create({ name, logo });
      await brand.update({ slug: generateSlug(name, brand.id) });
      logger.log(`Brand created: ${name}`);
    }
    brandIds.set(name, brand.id);
  }

  // 3. Products (linked to their brand, categories and gallery images)
  let created = 0;
  for (const { brand, categories: categoryNames, images, ...data } of products) {
    if (await productModel.findOne({ where: { name: data.name } })) continue;

    const categoryIdList = categoryNames.map((name) => {
      const id = categoryIds.get(name);
      if (!id) throw new Error(`Product "${data.name}": unknown category "${name}"`);
      return id;
    });
    const brandId = brandIds.get(brand);
    if (!brandId) throw new Error(`Product "${data.name}": unknown brand "${brand}"`);

    const product = await productModel.create({
      ...data,
      offer: data.offer ?? null,
      offer_price: discountPrice(data.selling_price, data.offer),
      stock_status: data.stock > 0 ? StockStatus.IN_STOCK : StockStatus.OUT_OF_STOCK,
      brand_id: brandId,
      created_by: adminId,
    });
    await product.update({ slug: generateSlug(product.name, product.id) });
    await product.$set('categories', categoryIdList);
    await imageModel.bulkCreate(
      images.map((url, sort_order) => ({ product_id: product.id, url, sort_order })),
    );
    created++;
  }

  logger.log(`Products: ${created} created, ${products.length - created} already existed`);
}
