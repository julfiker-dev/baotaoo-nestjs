import { CreateAllNewsletterDto, CreateNewsletterDto } from './dto/create-newsletter.dto';
import { QueryNewsletterDto } from './dto/query-newsletter.dto';
import { NewsletterService } from './newsletter.service';
export declare class NewsletterController {
    private readonly newsletterService;
    constructor(newsletterService: NewsletterService);
    create(dto: CreateNewsletterDto): Promise<{
        message: string;
        data: import("./models/newsletter.model").Newsletter;
    }>;
    createAll(dto: CreateAllNewsletterDto): Promise<{
        message: string;
        data: {
            created: import("./models/newsletter.model").Newsletter[];
            skipped: string[];
        };
    }>;
    findAll(query: QueryNewsletterDto): Promise<{
        message: string;
        data: import("./models/newsletter.model").Newsletter[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findAllCsv(): Promise<{
        message: string;
        data: import("./models/newsletter.model").Newsletter[];
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("./models/newsletter.model").Newsletter;
    }>;
    update(id: number, dto: CreateNewsletterDto): Promise<{
        message: string;
        data: import("./models/newsletter.model").Newsletter;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
