import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import type {
  CreateAllNewsletterDto,
  CreateNewsletterDto,
} from './dto/create-newsletter.dto';
import type { QueryNewsletterDto } from './dto/query-newsletter.dto';
import { Newsletter } from './models/newsletter.model';

@Injectable()
export class NewsletterService {
  constructor(
    @InjectModel(Newsletter)
    private readonly newsletterModel: typeof Newsletter,
  ) {}

  async create(dto: CreateNewsletterDto) {
    const email = dto.email.toLowerCase();

    const exists = await this.newsletterModel.findOne({ where: { email } });
    if (exists) {
      throw new UnprocessableEntityException(
        'This email is already subscribed',
      );
    }

    const newsletter = await this.newsletterModel.create({
      email,
      is_active: dto.is_active ?? true,
    });

    return { message: 'Subscribed successfully', data: newsletter };
  }

  async createAll(dto: CreateAllNewsletterDto) {
    const emails = [...new Set(dto.emails)];

    const existing = await this.newsletterModel.findAll({
      where: { email: emails },
      attributes: ['email'],
    });
    const existingEmails = existing.map((row) => row.email);
    const newEmails = emails.filter((email) => !existingEmails.includes(email));

    const newsletters = await this.newsletterModel.bulkCreate(
      newEmails.map((email) => ({ email, is_active: true })),
    );

    return {
      message: `${newsletters.length} email(s) subscribed successfully`,
      data: {
        created: newsletters,
        skipped: existingEmails,
      },
    };
  }

  async findAll(query: QueryNewsletterDto) {
    const { page, limit, search, status } = query;

    const where: any = {};

    if (search) {
      where.email = { [Op.like]: `%${search}%` };
    } else if (status === 'active') {
      where.is_active = true;
    } else if (status === 'inactive') {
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

  async findOne(id: string) {
    const newsletter = await this.newsletterModel.findOne({
      where: { id: Number(id) },
    });
    if (!newsletter) throw new NotFoundException('Newsletter not found');
    return {
      message: 'Single Newsletter fetched successfully',
      data: newsletter,
    };
  }

  async update(id: number, dto: CreateNewsletterDto) {
    const newsletter = await this.newsletterModel.findByPk(id);
    if (!newsletter) throw new NotFoundException('Newsletter not found');

    await newsletter.update({
      email: dto.email?.toLowerCase() ?? newsletter.email,
      is_active: dto.is_active ?? newsletter.is_active,
    });

    return { message: 'Newsletter updated successfully', data: newsletter };
  }

  async remove(id: number) {
    const newsletter = await this.newsletterModel.findByPk(id);

    if (!newsletter) throw new NotFoundException('Newsletter not found');

    await newsletter.destroy();

    return {
      message: 'Newsletter deleted successfully',
      data: null,
    };
  }
}
