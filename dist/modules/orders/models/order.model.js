var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, BelongsTo, Column, CreatedAt, DataType, ForeignKey, HasMany, HasOne, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { User } from "../../users/models/user.model.js";
import { OrderStatus, OrderType, toOrderNo } from "../order.constants.js";
import { OrderBilling } from "./order-billing.model.js";
import { OrderItem } from "./order-item.model.js";
import { OrderPayment } from "./order-payment.model.js";
import { OrderStatusHistory } from "./order-status-history.model.js";
let Order = class Order extends Model {
    get order_no() {
        return toOrderNo(this.id);
    }
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Order.prototype, "id", void 0);
__decorate([
    Column(DataType.VIRTUAL),
    __metadata("design:type", String),
    __metadata("design:paramtypes", [])
], Order.prototype, "order_no", null);
__decorate([
    ForeignKey(() => User),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], Order.prototype, "user_id", void 0);
__decorate([
    BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'SET NULL' }),
    __metadata("design:type", User)
], Order.prototype, "user", void 0);
__decorate([
    Column({ type: DataType.ENUM(...Object.values(OrderType)), allowNull: false }),
    __metadata("design:type", String)
], Order.prototype, "type", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], Order.prototype, "subtotal", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], Order.prototype, "delivery_charge", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], Order.prototype, "total", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(OrderStatus)),
        allowNull: false,
        defaultValue: OrderStatus.PENDING,
    }),
    __metadata("design:type", String)
], Order.prototype, "status", void 0);
__decorate([
    HasOne(() => OrderBilling, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], Order.prototype, "billing", void 0);
__decorate([
    HasMany(() => OrderPayment, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], Order.prototype, "payments", void 0);
__decorate([
    HasMany(() => OrderItem, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], Order.prototype, "items", void 0);
__decorate([
    HasMany(() => OrderStatusHistory, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], Order.prototype, "histories", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Order.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Order.prototype, "updated_at", void 0);
Order = __decorate([
    Table({
        tableName: 'orders',
        underscored: true,
        indexes: [
            { name: 'orders_status_idx', fields: ['status'] },
            { name: 'orders_user_id_idx', fields: ['user_id'] },
        ],
    })
], Order);
export { Order };
//# sourceMappingURL=order.model.js.map