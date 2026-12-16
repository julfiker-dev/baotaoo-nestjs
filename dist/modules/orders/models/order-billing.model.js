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
import { Order } from "./order.model.js";
let OrderBilling = class OrderBilling extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], OrderBilling.prototype, "id", void 0);
__decorate([
    ForeignKey(() => Order),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], OrderBilling.prototype, "order_id", void 0);
__decorate([
    BelongsTo(() => Order, { foreignKey: 'order_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Object)
], OrderBilling.prototype, "order", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "name", void 0);
__decorate([
    Column({ type: DataType.STRING(20), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "phone", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "email", void 0);
__decorate([
    Column({ type: DataType.STRING(500), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "address", void 0);
__decorate([
    Column({ type: DataType.STRING(50), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "division", void 0);
__decorate([
    Column({ type: DataType.STRING(100), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "district", void 0);
__decorate([
    Column({ type: DataType.STRING(100), allowNull: false }),
    __metadata("design:type", String)
], OrderBilling.prototype, "thana", void 0);
__decorate([
    Column(DataType.TEXT),
    __metadata("design:type", Object)
], OrderBilling.prototype, "note", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], OrderBilling.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], OrderBilling.prototype, "updated_at", void 0);
OrderBilling = __decorate([
    Table({
        tableName: 'order_billings',
        underscored: true,
        indexes: [
            { name: 'order_billings_order_id_unique', unique: true, fields: ['order_id'] },
            { name: 'order_billings_email_idx', fields: ['email'] },
            { name: 'order_billings_phone_idx', fields: ['phone'] },
        ],
    })
], OrderBilling);
export { OrderBilling };
//# sourceMappingURL=order-billing.model.js.map