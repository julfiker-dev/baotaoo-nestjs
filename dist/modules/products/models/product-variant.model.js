var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, Column, CreatedAt, DataType, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { StockStatus } from "../product.constants.js";
let ProductVariant = class ProductVariant extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], ProductVariant.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], ProductVariant.prototype, "product_id", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], ProductVariant.prototype, "variation_value_id", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], ProductVariant.prototype, "purchase_price", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], ProductVariant.prototype, "selling_price", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], ProductVariant.prototype, "offer", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], ProductVariant.prototype, "offer_price", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: true, defaultValue: null }),
    __metadata("design:type", Object)
], ProductVariant.prototype, "stock", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(StockStatus)),
        allowNull: true,
        defaultValue: null,
    }),
    __metadata("design:type", Object)
], ProductVariant.prototype, "stock_status", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], ProductVariant.prototype, "image", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: false }),
    __metadata("design:type", Boolean)
], ProductVariant.prototype, "default_price", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], ProductVariant.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], ProductVariant.prototype, "updated_at", void 0);
ProductVariant = __decorate([
    Table({
        tableName: 'product_variants',
        underscored: true,
        indexes: [
            { name: 'product_variants_product_id_idx', fields: ['product_id'] },
            {
                name: 'product_variants_value_unique',
                unique: true,
                fields: ['variation_value_id'],
            },
        ],
    })
], ProductVariant);
export { ProductVariant };
//# sourceMappingURL=product-variant.model.js.map