import type { INestApplicationContext, Logger } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import {
  BannerTone,
  PromotionBanner,
} from '@/modules/promotion-banners/models/promotion-banner.model';

const promotionBanners = [
  {
    eyebrow: 'The Sneaker Edit',
    title: 'Start With\nthe Shoes.',
    text: 'One standout pair. Plenty of ways to wear it.',
    cta: 'Explore Sneakers',
    href: '/#sneakers',
    image:
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900&q=80&auto=format&fit=crop',
    tone: BannerTone.DARK,
  },
  {
    eyebrow: 'Weekday to Weekend',
    title: 'A Sharper\nEveryday Look.',
    text: 'Explore loafers and formal shoes for your next dressed-up plan.',
    cta: 'Shop Loafers & Formals',
    href: '/#loafers',
    image:
      'https://images.unsplash.com/photo-1616406432452-07bc5938759d?w=900&q=80&auto=format&fit=crop',
    tone: BannerTone.LIGHT,
  },
];

/** Seeds only when the table is empty, so banners edited or deleted from the admin panel are never re-created. */
export async function seedPromotionBanners(
  app: INestApplicationContext,
  logger: Logger,
) {
  const bannerModel = app.get<typeof PromotionBanner>(
    getModelToken(PromotionBanner),
  );

  if (await bannerModel.count()) return;

  for (const banner of promotionBanners) {
    await bannerModel.create({ ...banner, is_active: true });
    logger.log(`Promotion banner created: ${banner.title.replace('\n', ' ')}`);
  }
}
