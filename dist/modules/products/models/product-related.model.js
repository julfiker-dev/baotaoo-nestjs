var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, DataType, ForeignKey, Model, PrimaryKey, Table, } from 'sequelize-typescript';
import { Product } from "./product.model.js";
let ProductRelated = class ProductRelated extends Model {
};
__decorate([
    PrimaryKey,
    ForeignKey(() => Product),
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], ProductRelated.prototype, "product_id", void 0);
__decorate([
    PrimaryKey,
    ForeignKey(() => Product),
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], ProductRelated.prototype, "related_product_id", void 0);
ProductRelated = __decorate([
    Table({ tableName: 'product_related', underscored: true, timestamps: false })
], ProductRelated);
export { ProductRelated };
//# sourceMappingURL=product-related.model.js.map