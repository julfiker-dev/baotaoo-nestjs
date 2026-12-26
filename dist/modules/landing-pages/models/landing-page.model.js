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
import { LandingPageStatus } from "../landing-page.constants.js";
let LandingPage = class LandingPage extends Model {
};
__decorate([
    PrimaryKey,
    AutoIncrement,
    Column(DataType.INTEGER),
    __metadata("design:type", Number)
], LandingPage.prototype, "id", void 0);
__decorate([
    Column({ type: DataType.STRING(150), allowNull: false }),
    __metadata("design:type", String)
], LandingPage.prototype, "title", void 0);
__decorate([
    Column({ type: DataType.STRING(160), allowNull: false }),
    __metadata("design:type", String)
], LandingPage.prototype, "slug", void 0);
__decorate([
    Column({
        type: DataType.ENUM(...Object.values(LandingPageStatus)),
        allowNull: false,
        defaultValue: LandingPageStatus.UNPUBLISHED,
    }),
    __metadata("design:type", String)
], LandingPage.prototype, "status", void 0);
__decorate([
    Column({ type: DataType.STRING(40), allowNull: false, defaultValue: 'blank' }),
    __metadata("design:type", String)
], LandingPage.prototype, "template", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Object)
], LandingPage.prototype, "product_id", void 0);
__decorate([
    Column({ type: DataType.JSON, allowNull: false }),
    __metadata("design:type", Object)
], LandingPage.prototype, "theme", void 0);
__decorate([
    Column({ type: DataType.JSON, allowNull: false }),
    __metadata("design:type", Object)
], LandingPage.prototype, "product_data", void 0);
__decorate([
    Column({ type: DataType.JSON, allowNull: false }),
    __metadata("design:type", Array)
], LandingPage.prototype, "blocks", void 0);
__decorate([
    Column({ type: DataType.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 }),
    __metadata("design:type", Number)
], LandingPage.prototype, "orders_count", void 0);
__decorate([
    Column({ type: DataType.DATE, allowNull: true }),
    __metadata("design:type", Object)
], LandingPage.prototype, "published_at", void 0);
__decorate([
    Column({ type: DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Object)
], LandingPage.prototype, "created_by", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], LandingPage.prototype, "created_at", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], LandingPage.prototype, "updated_at", void 0);
LandingPage = __decorate([
    Table({
        tableName: 'landing_pages',
        underscored: true,
        indexes: [
            { name: 'landing_pages_slug_unique', unique: true, fields: ['slug'] },
            { name: 'landing_pages_status_idx', fields: ['status'] },
            { name: 'landing_pages_product_id_idx', fields: ['product_id'] },
        ],
    })
], LandingPage);
export { LandingPage };
//# sourceMappingURL=landing-page.model.js.map