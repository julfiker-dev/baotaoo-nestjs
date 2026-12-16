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
let Brand = class Brand extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Brand.prototype, "id", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], Brand.prototype, "name", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], Brand.prototype, "slug", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], Brand.prototype, "logo", void 0);
__decorate([
    Column({ defaultValue: true }),
    __metadata("design:type", Boolean)
], Brand.prototype, "is_active", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Brand.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Brand.prototype, "updated_at", void 0);
Brand = __decorate([
    Table({
        tableName: 'brands',
        underscored: true,
        indexes: [
            { name: 'brands_name_unique', unique: true, fields: ['name'] },
            { name: 'brands_slug_unique', unique: true, fields: ['slug'] },
            { name: 'brands_is_active_idx', fields: ['is_active'] },
        ],
    })
], Brand);
export { Brand };
//# sourceMappingURL=brand.model.js.map