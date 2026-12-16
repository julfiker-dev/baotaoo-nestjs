import { CreateSupportDto } from './dto/create-support.dto';
import { QuerySupportDto } from './dto/query-support.dto';
import { ReplySupportDto } from './dto/reply-support.dto';
import { SupportService } from './support.service';
export declare class SupportController {
    private readonly supportService;
    constructor(supportService: SupportService);
    create(dto: CreateSupportDto): Promise<{
        message: string;
        data: import("./models/support.model").Support;
    }>;
    findAll(query: QuerySupportDto): Promise<{
        message: string;
        data: import("./models/support.model").Support[];
        meta: {
            page: number;
            total: number;
            limit: number;
        };
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: import("./models/support.model").Support;
    }>;
    reply(id: number, dto: ReplySupportDto): Promise<{
        message: string;
        data: import("./models/support.model").Support;
    }>;
}
