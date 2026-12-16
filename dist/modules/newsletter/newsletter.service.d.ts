import type { CreateAllNewsletterDto, CreateNewsletterDto } from './dto/create-newsletter.dto';
import type { QueryNewsletterDto } from './dto/query-newsletter.dto';
import { Newsletter } from './models/newsletter.model';
export declare class NewsletterService {
    private readonly newsletterModel;
    constructor(newsletterModel: typeof Newsletter);
    create(dto: CreateNewsletterDto): Promise<{
        message: string;
        data: Newsletter;
    }>;
    createAll(dto: CreateAllNewsletterDto): Promise<{
        message: string;
        data: {
            created: Newsletter[];
            skipped: string[];
        };
    }>;
    findAll(query: QueryNewsletterDto): Promise<{
        message: string;
        data: Newsletter[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findAllCsv(): Promise<{
        message: string;
        data: Newsletter[];
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: Newsletter;
    }>;
    update(id: number, dto: CreateNewsletterDto): Promise<{
        message: string;
        data: Newsletter;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: null;
    }>;
}
