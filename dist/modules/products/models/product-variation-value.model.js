var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, Column, CreatedAt, DataType, HasOne, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { ProductVariant } from "./product-variant.model.js";
let ProductVariationValue = class ProductVariationValue extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], ProductVariationValue.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], ProductVariationValue.prototype, "variation_id", void 0);
__decorate([
    Column({ type: DataType.STRING(100), allowNull: false }),
    __metadata("design:type", String)
], ProductVariationValue.prototype, "label", void 0);
__decorate([
    Column(DataType.STRING(20)),
    __metadata("design:type", Object)
], ProductVariationValue.prototype, "color", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], ProductVariationValue.prototype, "image", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: 0 }),
    __metadata("design:type", Number)
], ProductVariationValue.prototype, "sort_order", void 0);
__decorate([
    HasOne(() => ProductVariant, {
        foreignKey: 'variation_value_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", ProductVariant)
], ProductVariationValue.prototype, "variants", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], ProductVariationValue.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], ProductVariationValue.prototype, "updated_at", void 0);
ProductVariationValue = __decorate([
    Table({
        tableName: 'product_variation_values',
        underscored: true,
        indexes: [
            {
                name: 'product_variation_values_variation_id_idx',
                fields: ['variation_id', 'sort_order'],
            },
        ],
    })
], ProductVariationValue);
export { ProductVariationValue };
//# sourceMappingURL=product-variation-value.model.js.map