var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { SETTINGS_ID, Setting } from "./models/setting.model.js";
let SettingsService = class SettingsService {
    constructor(settingModel) {
        this.settingModel = settingModel;
    }
    async find() {
        const settings = await this.settingModel.findByPk(SETTINGS_ID);
        return { message: 'Settings fetched successfully', data: settings };
    }
    async upsert(dto) {
        const [settings] = await this.settingModel.upsert({
            id: SETTINGS_ID,
            inside_dhaka: dto.inside_dhaka ?? 0,
            outside_dhaka: dto.outside_dhaka ?? 0,
            company_email: dto.company_email ?? null,
        });
        return { message: 'Settings saved successfully', data: settings };
    }
};
SettingsService = __decorate([
    Injectable(),
    __param(0, InjectModel(Setting)),
    __metadata("design:paramtypes", [Object])
], SettingsService);
export { SettingsService };
//# sourceMappingURL=settings.service.js.map