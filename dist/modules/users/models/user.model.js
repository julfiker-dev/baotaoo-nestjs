var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, Column, CreatedAt, DataType, DeletedAt, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { Role } from "../../../common/constants/role.enum.js";
export const USER_SECRET_FIELDS = [
    'password',
    'otp',
    'otp_expires_at',
];
let User = class User extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], User.prototype, "phone", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], User.prototype, "avatar", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(Role)),
        defaultValue: Role.CUSTOMER,
    }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    Column({ defaultValue: true }),
    __metadata("design:type", Boolean)
], User.prototype, "is_active", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], User.prototype, "otp", void 0);
__decorate([
    Column(DataType.DATE),
    __metadata("design:type", Object)
], User.prototype, "otp_expires_at", void 0);
__decorate([
    Column({ defaultValue: false }),
    __metadata("design:type", Boolean)
], User.prototype, "is_phone_verified", void 0);
__decorate([
    Column({ defaultValue: false }),
    __metadata("design:type", Boolean)
], User.prototype, "is_email_verified", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], User.prototype, "block_reason", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], User.prototype, "address", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], User.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], User.prototype, "updated_at", void 0);
__decorate([
    DeletedAt,
    __metadata("design:type", Object)
], User.prototype, "deleted_at", void 0);
User = __decorate([
    Table({
        tableName: 'users',
        underscored: true,
        paranoid: true,
        defaultScope: { attributes: { exclude: [...USER_SECRET_FIELDS] } },
        scopes: { withSecrets: {} },
        indexes: [{ name: 'users_email_unique', unique: true, fields: ['email'] }],
    })
], User);
export { User };
//# sourceMappingURL=user.model.js.map