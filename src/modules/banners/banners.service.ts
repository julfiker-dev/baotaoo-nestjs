import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { StorageService } from '@/shared/storage/storage.service';
import type { CreateBannerDto, UpdateBannerDto } from './dto/create-banner.dto';
import { Banner } from './models/banner.model';

const FOLDER = 'banners';

@Injectable()
export class BannersService {
  constructor(
    @InjectModel(Banner) private readonly bannerModel: typeof Banner,
    private readonly storageService: StorageService,
  ) {}

  async create(dto: CreateBannerDto, image?: any) {
    if (!image) {
      throw new UnprocessableEntityException({
        message: 'Banner image is required',
        errors: [{ field: 'image', message: 'Banner image is required' }],
      });
    }

    const uploaded = await this.storageService.upload(FOLDER, image);

    try {
      const { image: _file, ...fields } = dto;
      const banner = await this.bannerModel.create({
        ...fields,
        image: uploaded.url,
        is_active: dto.is_active ?? true,
      });
      return { message: 'Banner created successfully', data: banner };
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
    return { message: 'Banners fetched successfully', data: banners };
  }

  /** Admin: every banner. */
  async findAllAdmin() {
    const banners = await this.bannerModel.findAll({ order: [['id', 'ASC']] });
    return { message: 'Banners fetched successfully', data: banners };
  }

  async findOne(id: number) {
    const banner = await this.bannerModel.findByPk(id);
    if (!banner) throw new NotFoundException('Banner not found');
    return { message: 'Banner fetched successfully', data: banner };
  }

  async update(id: number, dto: UpdateBannerDto, image?: any) {
    const banner = await this.bannerModel.findByPk(id);
    if (!banner) throw new NotFoundException('Banner not found');

    const oldImage = banner.image;
    const uploaded = image && (await this.storageService.upload(FOLDER, image));

    const { image: _file, ...fields } = dto;
    await banner.update({
      ...fields,
      ...(uploaded && { image: uploaded.url }),
    });

    if (uploaded) void this.storageService.remove(oldImage);

    return { message: 'Banner updated successfully', data: banner };
  }

  async remove(id: number) {
    const banner = await this.bannerModel.findByPk(id);
    if (!banner) throw new NotFoundException('Banner not found');

    await banner.destroy();
    await this.storageService.remove(banner.image);

    return { message: 'Banner deleted successfully', data: null };
  }
}
