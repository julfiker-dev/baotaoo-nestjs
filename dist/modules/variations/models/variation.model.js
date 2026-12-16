var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { AutoIncrement, Column, CreatedAt, DataType, HasMany, Model, PrimaryKey, Table, UpdatedAt, } from 'sequelize-typescript';
import { VariationType } from "../../products/product.constants.js";
import { VariationValue } from "./variation-value.model.js";
let Variation = class Variation extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Variation.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.STRING(50), allowNull: false }),
    __metadata("design:type", String)
], Variation.prototype, "name", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(VariationType)),
        allowNull: false,
        defaultValue: VariationType.TEXT,
    }),
    __metadata("design:type", String)
], Variation.prototype, "type", void 0);
__decorate([
    HasMany(() => VariationValue, {
        foreignKey: 'variation_id',
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", Array)
], Variation.prototype, "values", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Variation.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Variation.prototype, "updated_at", void 0);
Variation = __decorate([
    Table({
        tableName: 'variations',
        underscored: true,
        indexes: [{ name: 'variations_name_unique', unique: true, fields: ['name'] }],
    })
], Variation);
export { Variation };
//# sourceMappingURL=variation.model.js.map