var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';
export class QueryDashboardDto {
}
__decorate([
    ApiPropertyOptional({ example: '2026-11-01', description: 'Start date (YYYY-MM-DD, Dhaka time)' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], QueryDashboardDto.prototype, "from", void 0);
__decorate([
    ApiPropertyOptional({ example: '2026-11-30', description: 'End date (YYYY-MM-DD, Dhaka time, inclusive)' }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], QueryDashboardDto.prototype, "to", void 0);
//# sourceMappingURL=query-dashboard.dto.js.map