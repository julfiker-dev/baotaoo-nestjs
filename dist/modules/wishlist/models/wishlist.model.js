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
import { Product } from "../../products/models/product.model.js";
import { User } from "../../users/models/user.model.js";
let Wishlist = class Wishlist extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Wishlist.prototype, "id", void 0);
__decorate([
    ForeignKey(() => User),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], Wishlist.prototype, "user_id", void 0);
__decorate([
    BelongsTo(() => User, { foreignKey: 'user_id', onDelete: 'CASCADE' }),
    __metadata("design:type", User)
], Wishlist.prototype, "user", void 0);
__decorate([
    ForeignKey(() => Product),
    Column({ type: DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], Wishlist.prototype, "product_id", void 0);
__decorate([
    BelongsTo(() => Product, { foreignKey: 'product_id', onDelete: 'CASCADE' }),
    __metadata("design:type", Product)
], Wishlist.prototype, "product", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Wishlist.prototype, "created_at", void 0);
Wishlist = __decorate([
    Table({
        tableName: 'wishlists',
        underscored: true,
        updatedAt: false,
        indexes: [
            {
                name: 'wishlists_user_product_unique',
                unique: true,
                fields: ['user_id', 'product_id'],
            },
        ],
    })
], Wishlist);
export { Wishlist };
//# sourceMappingURL=wishlist.model.js.map