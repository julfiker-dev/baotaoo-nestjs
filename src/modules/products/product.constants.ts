export enum StockStatus {
  IN_STOCK = 'in_stock',
  OUT_OF_STOCK = 'out_of_stock',
}

export enum VariationType {
  TEXT = 'text',
  COLOR = 'color',
  IMAGE = 'image',
}

export const LOW_STOCK_THRESHOLD = 50;

/**
 * Multipart file field names:
 * - `images`                    gallery images (repeat the field; order is kept, the first is the cover)
 * - `variant_image_{v}_{j}`      image for variations[v].values[j].variants
 * - `value_image_{v}_{j}`        image for variations[v].values[j] (type "image")
 * - `size_chart_{v}`             size chart for variations[v]
 */
export const GALLERY_FIELDS = ['images', 'images[]'];
export const variantImageField = (v: number, j: number) =>
  `variant_image_${v}_${j}`;
export const valueImageField = (v: number, j: number) =>
  `value_image_${v}_${j}`;
export const sizeChartField = (v: number) => `size_chart_${v}`;

/** Homepage section a product is shown in (`all` = not pinned to a section). */
export enum SectionStatus {
  ALL = 'all',
  EVERYDAY = 'everyday',
  SIGNATURE = 'signature',
  CHANGE_PACE = 'change_pace',
  EXTRAS = 'extras',
}
