export declare enum StockLevel {
    ALL = "all",
    OUT_OF_STOCK = "out_of_stock",
    LOW_STOCK = "low_stock",
    IN_STOCK = "in_stock",
    LOW_STOCK_VARIANTS = "low_stock_variants"
}
export declare enum StockAdjustType {
    ADD = "add",
    REMOVE = "remove"
}
export declare const productStockSql: (alias: string) => string;
export declare const lowVariantsSql: (alias: string, lowLimit: string | number) => string;
