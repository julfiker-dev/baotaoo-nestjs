var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, BelongsTo, Column, CreatedAt, DataType, ForeignKey, HasMany, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
let Category = class Category extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Category.prototype, "id", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], Category.prototype, "name", void 0);
__decorate([
    Column(DataType.STRING(120)),
    __metadata("design:type", String)
], Category.prototype, "slug", void 0);
__decorate([
    Column(DataType.STRING),
    __metadata("design:type", Object)
], Category.prototype, "image", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: true }),
    __metadata("design:type", Boolean)
], Category.prototype, "is_active", void 0);
__decorate([
    ForeignKey(() => Category),
    Column(DataType.INTEGER),
    __metadata("design:type", Object)
], Category.prototype, "parent_id", void 0);
__decorate([
    BelongsTo(() => Category, { foreignKey: 'parent_id', onDelete: 'RESTRICT' }),
    __metadata("design:type", Category)
], Category.prototype, "parent", void 0);
__decorate([
    HasMany(() => Category, { foreignKey: 'parent_id', onDelete: 'RESTRICT' }),
    __metadata("design:type", Array)
], Category.prototype, "children", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Category.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Category.prototype, "updated_at", void 0);
Category = __decorate([
    Table({
        tableName: 'categories',
        underscored: true,
        indexes: [
            { name: 'categories_slug_unique', unique: true, fields: ['slug'] },
            { name: 'categories_parent_id_idx', fields: ['parent_id'] },
            { name: 'categories_is_active_idx', fields: ['is_active'] },
        ],
    })
], Category);
export { Category };
//# sourceMappingURL=category.model.js.map