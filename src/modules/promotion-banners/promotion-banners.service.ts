import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { StorageService } from '@/shared/storage/storage.service';
import type {
  CreatePromotionBannerDto,
  UpdatePromotionBannerDto,
} from './dto/create-promotion-banner.dto';
import { PromotionBanner } from './models/promotion-banner.model';

const FOLDER = 'promotion-banners';

@Injectable()
export class PromotionBannersService {
  constructor(
    @InjectModel(PromotionBanner)
    private readonly bannerModel: typeof PromotionBanner,
    private readonly storageService: StorageService,
  ) {}

  async create(dto: CreatePromotionBannerDto, image?: any) {
    if (!image) {
      throw new UnprocessableEntityException({
        message: 'Banner image is required',
        errors: [{ field: 'image', message: 'Banner image is required' }],
      });
    }

    const uploaded = await this.storageService.upload(FOLDER, image);

    try {
      const banner = await this.bannerModel.create({
        image: uploaded.url,
        eyebrow: dto.eyebrow || null,
        title: dto.title,
        text: dto.text || null,
        cta: dto.cta,
        href: dto.href,
        ...(dto.tone && { tone: dto.tone }),
        is_active: dto.is_active ?? true,
      });
      return { message: 'Promotion banner created successfully', data: banner };
    } catch (error) {
      await this.storageService.remove(uploaded.key);
      throw error;
    }
  }

  /** Storefront: only active banners, oldest first. */
  async findAllPublic() {
    const banners = await this.bannerModel.findAll({
      where: { is_active: true },
      order: [['id', 'ASC']],
    });
    return { message: 'Promotion banners fetched successfully', data: banners };
  }

  /** Admin: every banner. */
  async findAllAdmin() {
    const banners = await this.bannerModel.findAll({ order: [['id', 'ASC']] });
    return { message: 'Promotion banners fetched successfully', data: banners };
  }

  async update(id: number, dto: UpdatePromotionBannerDto, image?: any) {
    const banner = await this.bannerModel.findByPk(id);
    if (!banner) throw new NotFoundException('Promotion banner not found');

    const oldImage = banner.image;
    const uploaded = image && (await this.storageService.upload(FOLDER, image));

    const { image: _file, ...fields } = dto;
    await banner.update({
      ...fields,
      ...(uploaded && { image: uploaded.url }),
    });

    if (uploaded) void this.storageService.remove(oldImage);

    return { message: 'Promotion banner updated successfully', data: banner };
  }

  async remove(id: number) {
    const banner = await this.bannerModel.findByPk(id);
    if (!banner) throw new NotFoundException('Promotion banner not found');

    await banner.destroy();
    await this.storageService.remove(banner.image);

    return { message: 'Promotion banner deleted successfully', data: null };
  }
}
