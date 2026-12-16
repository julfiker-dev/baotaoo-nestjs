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
export var HeroTone;
(function (HeroTone) {
    HeroTone["EMERALD"] = "emerald";
    HeroTone["AMBER"] = "amber";
    HeroTone["ROSE"] = "rose";
})(HeroTone || (HeroTone = {}));
let Banner = class Banner extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], Banner.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.STRING, allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "image", void 0);
__decorate([
    Column({ type: DataType.STRING(100), allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "eyebrow", void 0);
__decorate([
    Column({ type: DataType.STRING(150), allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "title", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "text", void 0);
__decorate([
    Column({ type: DataType.STRING(60), allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "cta", void 0);
__decorate([
    Column({ type: DataType.STRING(255), allowNull: false }),
    __metadata("design:type", String)
], Banner.prototype, "href", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(HeroTone)),
        allowNull: false,
        defaultValue: HeroTone.EMERALD,
    }),
    __metadata("design:type", String)
], Banner.prototype, "tone", void 0);
__decorate([
    Column({ allowNull: false, defaultValue: true }),
    __metadata("design:type", Boolean)
], Banner.prototype, "is_active", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], Banner.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], Banner.prototype, "updated_at", void 0);
Banner = __decorate([
    Table({
        tableName: 'banners',
        underscored: true,
        indexes: [{ name: 'banners_is_active_idx', fields: ['is_active'] }],
    })
], Banner);
export { Banner };
//# sourceMappingURL=banner.model.js.map