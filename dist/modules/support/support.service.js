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
var SupportService_1;
import { Inject, Injectable, Logger, NotFoundException, UnprocessableEntityException, } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import { Op } from 'sequelize';
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { mailConfig } from "../../config/configuration.js";
import { User } from "../users/models/user.model.js";
import { SETTINGS_ID, Setting } from "../settings/models/setting.model.js";
import { Support } from "./models/support.model.js";
let SupportService = SupportService_1 = class SupportService {
    constructor(supportModel, userModel, settingModel, mailerService, mail) {
        this.supportModel = supportModel;
        this.userModel = userModel;
        this.settingModel = settingModel;
        this.mailerService = mailerService;
        this.mail = mail;
        this.logger = new Logger(SupportService_1.name);
    }
    async create(dto) {
        const user = dto.user_id ? await this.userModel.findByPk(dto.user_id) : null;
        if (dto.user_id && !user)
            throw new NotFoundException('User not found');
        const support = await this.supportModel.create({
            user_id: user?.id ?? null,
            name: user ? null : dto.name,
            email: user ? null : dto.email?.toLowerCase(),
            phone: user ? null : dto.phone,
            title: dto.title,
            note: dto.note,
        });
        setImmediate(() => void this.sendReceivedMail(support, user));
        return { message: 'Your Message has been sent', data: support };
    }
    async findAll(query) {
        const { page, limit, search, status } = query;
        const where = {
            ...(status && { status }),
            ...(search && {
                [Op.or]: [
                    ...['name', 'email', 'phone', 'title'].map((key) => ({
                        [key]: { [Op.like]: `%${search}%` },
                    })),
                    { '$user.name$': { [Op.like]: `%${search}%` } },
                    { '$user.email$': { [Op.like]: `%${search}%` } },
                ],
            }),
        };
        const { rows, count } = await this.supportModel.findAndCountAll({
            where,
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'name', 'email', 'phone', 'avatar'],
                },
            ],
            subQuery: false,
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Support notes fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async findOne(id) {
        const support = await this.findWithUser(id);
        return { message: 'Support note fetched successfully', data: support };
    }
    async reply(id, dto) {
        const support = await this.findWithUser(id);
        const to = support.user?.email ?? support.email;
        if (!to)
            throw new UnprocessableEntityException('No email to reply to');
        await support.update({ status: 'replied', reply: dto.reply, replied_at: new Date() });
        setImmediate(() => void this.sendReplyMail(support, to, dto.reply));
        return { message: 'Reply sent successfully', data: support };
    }
    async sendReplyMail(support, to, reply) {
        try {
            await this.mailerService.sendMail({
                to,
                subject: `Re: ${support.title}`,
                template: 'support-reply',
                context: {
                    company_email: await this.companyEmail(),
                    name: support.user?.name ?? support.name,
                    ticket: support.id,
                    title: support.title,
                    note: support.note,
                    reply,
                    frontendurl: this.mail.url,
                    year: new Date().getFullYear(),
                },
            });
        }
        catch (error) {
            this.logger.error(`Support reply mail failed (#${support.id})`, error);
        }
    }
    async companyEmail() {
        const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });
        return settings?.company_email ?? null;
    }
    async findWithUser(id) {
        const support = await this.supportModel.findByPk(id, {
            include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone', 'avatar'] }],
        });
        if (!support)
            throw new NotFoundException('Support note not found');
        return support;
    }
    async sendReceivedMail(support, user) {
        const to = user?.email ?? support.email;
        if (!to)
            return;
        try {
            await this.mailerService.sendMail({
                to,
                subject: 'We received your support request',
                template: 'support-received',
                context: {
                    company_email: await this.companyEmail(),
                    name: user?.name ?? support.name,
                    ticket: support.id,
                    title: support.title,
                    note: support.note,
                    frontendurl: this.mail.url,
                    year: new Date().getFullYear(),
                },
            });
        }
        catch (error) {
            this.logger.error(`Support mail failed (#${support.id})`, error);
        }
    }
};
SupportService = SupportService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(Support)),
    __param(1, InjectModel(User)),
    __param(2, InjectModel(Setting)),
    __param(4, Inject(mailConfig.KEY)),
    __metadata("design:paramtypes", [Object, Object, Object, MailerService, void 0])
], SupportService);
export { SupportService };
//# sourceMappingURL=support.service.js.map