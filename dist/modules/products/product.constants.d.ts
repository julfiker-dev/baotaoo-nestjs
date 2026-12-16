export declare enum StockStatus {
    IN_STOCK = "in_stock",
    OUT_OF_STOCK = "out_of_stock"
}
export declare enum VariationType {
    TEXT = "text",
    COLOR = "color",
    IMAGE = "image"
}
export declare const LOW_STOCK_THRESHOLD = 50;
export declare const GALLERY_FIELDS: string[];
export declare const variantImageField: (v: number, j: number) => string;
export declare const valueImageField: (v: number, j: number) => string;
export declare const sizeChartField: (v: number) => string;
export declare enum SectionStatus {
    ALL = "all",
    EVERYDAY = "everyday",
    SIGNATURE = "signature",
    CHANGE_PACE = "change_pace",
    EXTRAS = "extras"
}
