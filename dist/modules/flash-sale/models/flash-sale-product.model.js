var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, BelongsTo, Column, CreatedAt, DataType, ForeignKey, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { Product } from "../../products/models/product.model.js";
let FlashSaleProduct = class FlashSaleProduct extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], FlashSaleProduct.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Product),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], FlashSaleProduct.prototype, "product_id", void 0);
__decorate([
    BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Product)
], FlashSaleProduct.prototype, "product", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], FlashSaleProduct.prototype, "offer_price", void 0);
__decorate([
    Column(DataType.DECIMAL(12, 2)),
    __metadata("design:type", Object)
], FlashSaleProduct.prototype, "offer", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], FlashSaleProduct.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], FlashSaleProduct.prototype, "updated_at", void 0);
FlashSaleProduct = __decorate([
    Table({
        tableName: 'flash_sale_products',
        underscored: true,
        indexes: [
            {
                name: 'flash_sale_products_product_unique',
                unique: true,
                fields: ['product_id'],
            },
        ],
    })
], FlashSaleProduct);
export { FlashSaleProduct };
//# sourceMappingURL=flash-sale-product.model.js.map