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
import { PaymentMethod, PaymentStatus } from "../order.constants.js";
import { Order } from "./order.model.js";
let OrderPayment = class OrderPayment extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], OrderPayment.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Order),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], OrderPayment.prototype, "order_id", void 0);
__decorate([
    BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], OrderPayment.prototype, "order", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(PaymentMethod)),
        allowNull: false,
        defaultValue: PaymentMethod.COD,
    }),
    __metadata("design:type", String)
], OrderPayment.prototype, "method", void 0);
__decorate([
    Column({ type: DataType.DECIMAL(12, 2), allowNull: false }),
    __metadata("design:type", Number)
], OrderPayment.prototype, "amount", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(PaymentStatus)),
        allowNull: false,
        defaultValue: PaymentStatus.UNPAID,
    }),
    __metadata("design:type", String)
], OrderPayment.prototype, "status", void 0);
__decorate([
    Column(DataType.STRING(100)),
    __metadata("design:type", Object)
], OrderPayment.prototype, "transaction_id", void 0);
__decorate([
    Column(DataType.DATE),
    __metadata("design:type", Object)
], OrderPayment.prototype, "paid_at", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], OrderPayment.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], OrderPayment.prototype, "updated_at", void 0);
OrderPayment = __decorate([
    Table({
        tableName: 'order_payments',
        underscored: true,
        indexes: [
            { name: 'order_payments_order_id_idx', fields: ['order_id'] },
            { name: 'order_payments_status_idx', fields: ['status'] },
        ],
    })
], OrderPayment);
export { OrderPayment };
//# sourceMappingURL=order-payment.model.js.map