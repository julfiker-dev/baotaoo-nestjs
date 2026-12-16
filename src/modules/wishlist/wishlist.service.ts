import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { Includeable } from 'sequelize';
import { Category } from '@/modules/categories/models/category.model';
import { FlashSaleService } from '@/modules/flash-sale/flash-sale.service';
import { Product } from '@/modules/products/models/product.model';
import { ProductImage } from '@/modules/products/models/product-image.model';
import type { GuestWishlistDto } from './dto/guest-wishlist.dto';
import type { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
import { Wishlist } from './models/wishlist.model';

@Injectable()
export class WishlistService {
  constructor(
    @InjectModel(Wishlist) private readonly wishlistModel: typeof Wishlist,
    @InjectModel(Product) private readonly productModel: typeof Product,
    private readonly flashSaleService: FlashSaleService,
  ) {}

  async findAll(userId: number) {
    const items = await this.wishlistModel.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Product,
          as: 'product',
          attributes: this.productAttributes,
          include: this.productInclude,
        },
      ],
      order: [['created_at', 'DESC']],
    });

    const data = items.map((item) => item.toJSON());
    await this.flashSaleService.apply(data.map((item) => item.product).filter(Boolean));

    return { message: 'Wishlist fetched successfully', data };
  }

  async findGuest({ product_ids }: GuestWishlistDto) {
    const products = await this.productModel.findAll({
      where: { id: product_ids },
      attributes: this.productAttributes,
      include: this.productInclude,
    });

    const data = await this.flashSaleService.apply(products.map((p) => p.toJSON()));
    return { message: 'Wishlist fetched successfully', data };
  }

  async toggle(userId: number, { product_id }: ToggleWishlistDto) {
    const existing = await this.wishlistModel.findOne({
      where: { user_id: userId, product_id },
    });

    if (existing) {
      await existing.destroy();
      return {
        message: 'Removed from wishlist',
        data: { product_id, wishlisted: false },
      };
    }

    const product = await this.productModel.findByPk(product_id);
    if (!product) throw new NotFoundException('Product not found');

    await this.wishlistModel.create({ user_id: userId, product_id });
    return {
      message: 'Added to wishlist',
      data: { product_id, wishlisted: true },
    };
  }

  private readonly productAttributes = {
    exclude: ['purchase_price', 'created_by'],
  };

  private readonly productInclude: Includeable[] = [
    {
      model: Category,
      as: 'categories',
      attributes: ['id', 'name', 'slug'],
      through: { attributes: [] },
    },
    {
      model: ProductImage,
      as: 'images',
      attributes: ['id', 'url', 'sort_order'],
      separate: true,
      order: [['sort_order', 'ASC']],
    },
  ];
}
