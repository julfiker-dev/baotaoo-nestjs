export var StockLevel;
(function (StockLevel) {
    StockLevel["ALL"] = "all";
    StockLevel["OUT_OF_STOCK"] = "out_of_stock";
    StockLevel["LOW_STOCK"] = "low_stock";
    StockLevel["IN_STOCK"] = "in_stock";
    StockLevel["LOW_STOCK_VARIANTS"] = "low_stock_variants";
})(StockLevel || (StockLevel = {}));
export var StockAdjustType;
(function (StockAdjustType) {
    StockAdjustType["ADD"] = "add";
    StockAdjustType["REMOVE"] = "remove";
})(StockAdjustType || (StockAdjustType = {}));
const stockSql = (alias) => `IF(${alias}.stock_status = 'out_of_stock', 0, ${alias}.stock)`;
export const productStockSql = (alias) => stockSql(alias);
export const lowVariantsSql = (alias, lowLimit) => `(SELECT COUNT(*) FROM product_variants pv
    WHERE pv.product_id = ${alias}.id AND pv.stock IS NOT NULL AND ${stockSql('pv')} < ${lowLimit})`;
//# sourceMappingURL=inventory.constants.js.map