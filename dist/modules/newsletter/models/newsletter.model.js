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
let Newsletter = class Newsletter extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Newsletter.prototype, "id", void 0);
__decorate([
    Column({
        type: DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Newsletter.prototype, "email", void 0);
__decorate([
    Column({ defaultValue: true }),
    __metadata("design:type", Boolean)
], Newsletter.prototype, "is_active", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Newsletter.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Newsletter.prototype, "updated_at", void 0);
Newsletter = __decorate([
    Table({
        tableName: 'newsletters',
        underscored: true,
        indexes: [
            { name: 'newsletters_email_unique', unique: true, fields: ['email'] },
            { name: 'newsletters_is_active_idx', fields: ['is_active'] },
        ],
    })
], Newsletter);
export { Newsletter };
//# sourceMappingURL=newsletter.model.js.map