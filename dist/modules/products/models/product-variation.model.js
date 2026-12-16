var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, Column, CreatedAt, DataType, HasMany, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { VariationType } from "../product.constants.js";
import { ProductVariationValue } from "./product-variation-value.model.js";
let ProductVariation = class ProductVariation extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], ProductVariation.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], ProductVariation.prototype, "product_id", void 0);
__decorate([
    Column({ type: DataType.STRING(50), allowNull: false }),
    __metadata("design:type", String)
], ProductVariation.prototype, "name", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(VariationType)),
        allowNull: false,
        defaultValue: VariationType.TEXT,
    }),
    __metadata("design:type", String)
], ProductVariation.prototype, "type", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: false }),
    __metadata("design:type", Boolean)
], ProductVariation.prototype, "is_required", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], ProductVariation.prototype, "size_chart", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: 0 }),
    __metadata("design:type", Number)
], ProductVariation.prototype, "sort_order", void 0);
__decorate([
    HasMany(() => ProductVariationValue, {
        foreignKey: 'variation_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", Array)
], ProductVariation.prototype, "values", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], ProductVariation.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], ProductVariation.prototype, "updated_at", void 0);
ProductVariation = __decorate([
    Table({
        tableName: 'product_variations',
        underscored: true,
        indexes: [
            {
                name: 'product_variations_product_id_idx',
                fields: ['product_id', 'sort_order'],
            },
        ],
    })
], ProductVariation);
export { ProductVariation };
//# sourceMappingURL=product-variation.model.js.map