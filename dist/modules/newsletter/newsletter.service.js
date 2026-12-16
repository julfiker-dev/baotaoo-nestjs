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
import { Injectable, NotFoundException, UnprocessableEntityException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { Newsletter } from "./models/newsletter.model.js";
let NewsletterService = class NewsletterService {
    constructor(newsletterModel) {
        this.newsletterModel = newsletterModel;
    }
    async create(dto) {
        const email = dto.email.toLowerCase();
        const exists = await this.newsletterModel.findOne({ where: { email } });
        if (exists) {
            throw new UnprocessableEntityException('This email is already subscribed');
        }
        const newsletter = await this.newsletterModel.create({
            email,
            is_active: dto.is_active ?? true,
        });
        return { message: 'Subscribed successfully', data: newsletter };
    }
    async createAll(dto) {
        const emails = [...new Set(dto.emails)];
        const existing = await this.newsletterModel.findAll({
            where: { email: emails },
            attributes: ['email'],
        });
        const existingEmails = existing.map((row) => row.email);
        const newEmails = emails.filter((email) => !existingEmails.includes(email));
        const newsletters = await this.newsletterModel.bulkCreate(newEmails.map((email) => ({ email, is_active: true })));
        return {
            message: `${newsletters.length} email(s) subscribed successfully`,
            data: {
                created: newsletters,
                skipped: existingEmails,
            },
        };
    }
    async findAll(query) {
        const { page, limit, search, status } = query;
        const where = {};
        if (search) {
            where.email = { [Op.like]: `%${search}%` };
        }
        else if (status === 'active') {
            where.is_active = true;
        }
        else if (status === 'inactive') {
            where.is_active = false;
        }
        const { rows, count } = await this.newsletterModel.findAndCountAll({
            where,
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Newsletters fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async findAllCsv() {
        const newsletters = await this.newsletterModel.findAll();
        return {
            message: 'All newsletters fetched successfully',
            data: newsletters,
        };
    }
    async findOne(id) {
        const newsletter = await this.newsletterModel.findOne({
            where: { id: Number(id) },
        });
        if (!newsletter)
            throw new NotFoundException('Newsletter not found');
        return {
            message: 'Single Newsletter fetched successfully',
            data: newsletter,
        };
    }
    async update(id, dto) {
        const newsletter = await this.newsletterModel.findByPk(id);
        if (!newsletter)
            throw new NotFoundException('Newsletter not found');
        await newsletter.update({
            email: dto.email?.toLowerCase() ?? newsletter.email,
            is_active: dto.is_active ?? newsletter.is_active,
        });
        return { message: 'Newsletter updated successfully', data: newsletter };
    }
    async remove(id) {
        const newsletter = await this.newsletterModel.findByPk(id);
        if (!newsletter)
            throw new NotFoundException('Newsletter not found');
        await newsletter.destroy();
        return {
            message: 'Newsletter deleted successfully',
            data: null,
        };
    }
};
NewsletterService = __decorate([
    Injectable(),
    __param(0, InjectModel(Newsletter)),
    __metadata("design:paramtypes", [Object])
], NewsletterService);
export { NewsletterService };
//# sourceMappingURL=newsletter.service.js.map