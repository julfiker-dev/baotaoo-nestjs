var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, BelongsTo, Column, CreatedAt, DataType, ForeignKey, Model, PrimaryKey, Table, } from 'sequelize-typescript';
import { Product } from "../../products/models/product.model.js";
import { Order } from "./order.model.js";
let OrderItem = class OrderItem extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], OrderItem.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Order),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], OrderItem.prototype, "order_id", void 0);
__decorate([
    BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], OrderItem.prototype, "order", void 0);
__decorate([
    ForeignKey(() => Product),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], OrderItem.prototype, "product_id", void 0);
__decorate([
    BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'SET NULL' }),
    __metadata("design:type", Product)
], OrderItem.prototype, "product", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false, defaultValue: '' }),
    __metadata("design:type", String)
], OrderItem.prototype, "value_ids", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], OrderItem.prototype, "quantity", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], OrderItem.prototype, "name", void 0);
__decorate([
    Column(DataType.STRING(255)),
    __metadata("design:type", Object)
], OrderItem.prototype, "slug", void 0);
__decorate([
    Column(DataType.STRING(500)),
    __metadata("design:type", Object)
], OrderItem.prototype, "image", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false, defaultValue: '' }),
    __metadata("design:type", String)
], OrderItem.prototype, "options", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], OrderItem.prototype, "price", void 0);
__decorate([
    Column(DataType.DECIMAL(5, 2)),
    __metadata("design:type", Object)
], OrderItem.prototype, "flash_offer", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], OrderItem.prototype, "created_at", void 0);
OrderItem = __decorate([
    Table({
        tableName: 'order_items',
        underscored: true,
        updatedAt: false,
        indexes: [{ name: 'order_items_order_id_idx', fields: ['order_id'] }],
    })
], OrderItem);
export { OrderItem };
//# sourceMappingURL=order-item.model.js.map