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
import { User } from "../../users/models/user.model.js";
export const SUPPORT_STATUS = ['pending', 'replied'];
let Support = class Support extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Support.prototype, "id", void 0);
__decorate([
    ForeignKey(() => User),
    Column({ type: DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "user_id", void 0);
__decorate([
    BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'SET NULL' }),
    __metadata("design:type", User)
], Support.prototype, "user", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "name", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "email", void 0);
__decorate([
    Column({ type: DataType.STRING(20), allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "phone", void 0);
__decorate([
    Column({ type: DataType.STRING(100), allowNull: false }),
    __metadata("design:type", String)
], Support.prototype, "title", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: false }),
    __metadata("design:type", String)
], Support.prototype, "note", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...SUPPORT_STATUS),
        allowNull: false,
        defaultValue: 'pending',
    }),
    __metadata("design:type", String)
], Support.prototype, "status", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "reply", void 0);
__decorate([
    Column({ type: DataType.DATE, allowNull: true }),
    __metadata("design:type", Object)
], Support.prototype, "replied_at", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Support.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Support.prototype, "updated_at", void 0);
Support = __decorate([
    Table({
        tableName: 'supports',
        underscored: true,
        indexes: [{ name: 'supports_user_id_idx', fields: ['user_id'] }],
    })
], Support);
export { Support };
//# sourceMappingURL=support.model.js.map