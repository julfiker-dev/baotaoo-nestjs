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
export var BannerTone;
(function (BannerTone) {
    BannerTone["DARK"] = "dark";
    BannerTone["LIGHT"] = "light";
})(BannerTone || (BannerTone = {}));
let PromotionBanner = class PromotionBanner extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], PromotionBanner.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: false }),
    __metadata("design:type", String)
], PromotionBanner.prototype, "image", void 0);
__decorate([
    Column(DataType.STRING(100)),
    __metadata("design:type", Object)
], PromotionBanner.prototype, "eyebrow", void 0);
__decorate([
    Column({ type: DataType.STRING(150), allowNull: false }),
    __metadata("design:type", String)
], PromotionBanner.prototype, "title", void 0);
__decorate([
    Column(DataType.STRING(255)),
    __metadata("design:type", Object)
], PromotionBanner.prototype, "text", void 0);
__decorate([
    Column({ type: DataType.STRING(60), allowNull: false }),
    __metadata("design:type", String)
], PromotionBanner.prototype, "cta", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], PromotionBanner.prototype, "href", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(BannerTone)),
        allowNull: false,
        defaultValue: BannerTone.DARK,
    }),
    __metadata("design:type", String)
], PromotionBanner.prototype, "tone", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: true }),
    __metadata("design:type", Boolean)
], PromotionBanner.prototype, "is_active", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], PromotionBanner.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], PromotionBanner.prototype, "updated_at", void 0);
PromotionBanner = __decorate([
    Table({
        tableName: 'promotion_banners',
        underscored: true,
        indexes: [{ name: 'promotion_banners_is_active_idx', fields: ['is_active'] }],
    })
], PromotionBanner);
export { PromotionBanner };
//# sourceMappingURL=promotion-banner.model.js.map