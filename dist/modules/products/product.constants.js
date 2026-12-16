export var StockStatus;
(function (StockStatus) {
    StockStatus["IN_STOCK"] = "in_stock";
    StockStatus["OUT_OF_STOCK"] = "out_of_stock";
})(StockStatus || (StockStatus = {}));
export var VariationType;
(function (VariationType) {
    VariationType["TEXT"] = "text";
    VariationType["COLOR"] = "color";
    VariationType["IMAGE"] = "image";
})(VariationType || (VariationType = {}));
export const LOW_STOCK_THRESHOLD = 50;
export const GALLERY_FIELDS = ['images', 'images[]'];
export const variantImageField = (v, j) => `variant_image_${v}_${j}`;
export const valueImageField = (v, j) => `value_image_${v}_${j}`;
export const sizeChartField = (v) => `size_chart_${v}`;
export var SectionStatus;
(function (SectionStatus) {
    SectionStatus["ALL"] = "all";
    SectionStatus["EVERYDAY"] = "everyday";
    SectionStatus["SIGNATURE"] = "signature";
    SectionStatus["CHANGE_PACE"] = "change_pace";
    SectionStatus["EXTRAS"] = "extras";
})(SectionStatus || (SectionStatus = {}));
//# sourceMappingURL=product.constants.js.map