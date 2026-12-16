import type { INestApplicationContext, Logger } from '@nestjs/common';
import { getModelToken } from '@nestjs/sequelize';
import { Banner, HeroTone } from '@/modules/banners/models/banner.model';

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

const banners = [
  {
    eyebrow: 'The Everyday Rotation',
    title: 'Your Next Favourite Pair.',
    text: 'Clean low-tops, retro shapes and bold silhouettes. Find sneakers that work with the way you dress.',
    cta: 'Shop Sneakers',
    href: '/#sneakers',
    image: unsplash('1552346154-21d32810aba3'),
    tone: HeroTone.EMERALD,
  },
  {
    eyebrow: 'Keep Your Day Moving',
    title: 'Set Your Own Pace.',
    text: 'Explore sports-inspired footwear for your daily rotation, from easy neutrals to standout colour combinations.',
    cta: 'Explore Sports Shoes',
    href: '/#sports-shoes',
    image: unsplash('1542291026-7eec264c27ff'),
    tone: HeroTone.AMBER,
  },
  {
    eyebrow: 'A Sharper Step',
    title: 'Dress Up From the Ground Up.',
    text: 'Discover loafers and formal shoes to pair with office outfits, evening plans and everything in between.',
    cta: 'Shop Loafers & Formals',
    href: '/#loafers',
    image: unsplash('1614253429340-98120bd6d753'),
    tone: HeroTone.ROSE,
  },
  {
    eyebrow: 'Switch Up Your Rotation',
    title: 'A Pair for Every Plan.',
    text: 'Make room for a statement boot, an everyday sandal or an easy slide. Choose the shape that fits your look.',
    cta: 'Explore the Collection',
    href: '/#boots',
    image: unsplash('1520639888713-7851133b1ed0'),
    tone: HeroTone.AMBER,
  },
  {
    eyebrow: 'The Finishing Touches',
    title: 'Complete the Look.',
    text: 'Add an everyday tee, a polo, a crossbody bag or a wallet to bring your outfit together.',
    cta: 'Shop Lifestyle',
    href: '/#lifestyle',
    image: unsplash('1548036328-c9fa89d128fa'),
    tone: HeroTone.EMERALD,
  },
];

/** Seeds only when the table is empty, so banners edited or deleted from the admin panel are never re-created. */
export async function seedBanners(app: INestApplicationContext, logger: Logger) {
  const bannerModel = app.get<typeof Banner>(getModelToken(Banner));

  if (await bannerModel.count()) return;

  for (const banner of banners) {
    await bannerModel.create({ ...banner, is_active: true });
    logger.log(`Banner created: ${banner.title}`);
  }
}
