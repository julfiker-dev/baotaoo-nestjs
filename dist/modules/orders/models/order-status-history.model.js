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
import { User } from "../../users/models/user.model.js";
import { OrderStatus } from "../order.constants.js";
import { Order } from "./order.model.js";
let OrderStatusHistory = class OrderStatusHistory extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], OrderStatusHistory.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Order),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], OrderStatusHistory.prototype, "order_id", void 0);
__decorate([
    BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], OrderStatusHistory.prototype, "order", void 0);
__decorate([
    Column({ type: DataType.ENUM(...Object.values(OrderStatus)), allowNull: false }),
    __metadata("design:type", String)
], OrderStatusHistory.prototype, "status", void 0);
__decorate([
    Column(DataType.TEXT),
    __metadata("design:type", Object)
], OrderStatusHistory.prototype, "note", void 0);
__decorate([
    ForeignKey(() => User),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], OrderStatusHistory.prototype, "changed_by", void 0);
__decorate([
    BelongsTo(() => User, { foreignKey: 'changed_by', onDelete: 'SET NULL' }),
    __metadata("design:type", User)
], OrderStatusHistory.prototype, "changer", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], OrderStatusHistory.prototype, "created_at", void 0);
OrderStatusHistory = __decorate([
    Table({
        tableName: 'order_status_histories',
        underscored: true,
        updatedAt: false,
        indexes: [{ name: 'order_status_histories_order_id_idx', fields: ['order_id'] }],
    })
], OrderStatusHistory);
export { OrderStatusHistory };
//# sourceMappingURL=order-status-history.model.js.map