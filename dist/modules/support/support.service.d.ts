import type { ConfigType } from '@nestjs/config';
import { MailerService } from '@nestjs-modules/mailer';
import { mailConfig } from "../../config/configuration";
import { User } from "../users/models/user.model";
import type { CreateSupportDto } from './dto/create-support.dto';
import type { QuerySupportDto } from './dto/query-support.dto';
import type { ReplySupportDto } from './dto/reply-support.dto';
import { Setting } from "../settings/models/setting.model";
import { Support } from './models/support.model';
export declare class SupportService {
    private readonly supportModel;
    private readonly userModel;
    private readonly settingModel;
    private readonly mailerService;
    private readonly mail;
    private readonly logger;
    constructor(supportModel: typeof Support, userModel: typeof User, settingModel: typeof Setting, mailerService: MailerService, mail: ConfigType<typeof mailConfig>);
    create(dto: CreateSupportDto): Promise<{
        message: string;
        data: Support;
    }>;
    findAll(query: QuerySupportDto): Promise<{
        message: string;
        data: Support[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: Support;
    }>;
    reply(id: number, dto: ReplySupportDto): Promise<{
        message: string;
        data: Support;
    }>;
    private sendReplyMail;
    private companyEmail;
    private findWithUser;
    private sendReceivedMail;
}
