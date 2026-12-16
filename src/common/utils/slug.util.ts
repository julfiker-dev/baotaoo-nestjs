import slugify from 'slugify';

export function generateSlug(name: string, id: string | number): string {
  const slug = slugify(name, {
    lower: true,
    strict: true,
    trim: true,
  });

  return `${slug}-${id}`;
}

export function discountPrice(sellingPrice: any, offer: any): string | null {
  if (offer) {
    const discount = (Number(sellingPrice) * Number(offer)) / 100;
    const value = sellingPrice - discount;

    return `${Math.floor(value)}`;
  } else {
    return null;
  }
}
