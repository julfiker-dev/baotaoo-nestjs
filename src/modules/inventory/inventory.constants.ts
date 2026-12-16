/**
 * Product filters:
 * - out_of_stock / low_stock / in_stock → by the product's OWN stock (same as the Status column)
 * - low_stock_variants → products with at least one variant (own stock) under low_limit
 */
export enum StockLevel {
  ALL = 'all',
  OUT_OF_STOCK = 'out_of_stock', // 0 (or marked out of stock)
  LOW_STOCK = 'low_stock', // 1 … low_limit - 1
  IN_STOCK = 'in_stock', // low_limit and more
  LOW_STOCK_VARIANTS = 'low_stock_variants',
}

export enum StockAdjustType {
  ADD = 'add',
  REMOVE = 'remove',
}

/** A row's stock as SQL — marked out_of_stock counts as 0. */
const stockSql = (alias: string) => `IF(${alias}.stock_status = 'out_of_stock', 0, ${alias}.stock)`;

/** The product's own stock (SQL). */
export const productStockSql = (alias: string) => stockSql(alias);

/**
 * How many variants of the product are under the low limit (SQL).
 * Only variants with their own stock — stock null = "Default Price" on → uses the product stock.
 * `lowLimit` is SQL: a number or a replacement like ":lowLimit".
 */
export const lowVariantsSql = (alias: string, lowLimit: string | number) =>
  `(SELECT COUNT(*) FROM product_variants pv
    WHERE pv.product_id = ${alias}.id AND pv.stock IS NOT NULL AND ${stockSql('pv')} < ${lowLimit})`;
