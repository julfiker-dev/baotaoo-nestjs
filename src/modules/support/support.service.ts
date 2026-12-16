import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { MailerService } from '@nestjs-modules/mailer';
import { Op } from 'sequelize';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { mailConfig } from '@/config/configuration';
import { User } from '@/modules/users/models/user.model';
import type { CreateSupportDto } from './dto/create-support.dto';
import type { QuerySupportDto } from './dto/query-support.dto';
import type { ReplySupportDto } from './dto/reply-support.dto';
import { SETTINGS_ID, Setting } from '@/modules/settings/models/setting.model';
import { Support } from './models/support.model';

@Injectable()
export class SupportService {
  private readonly logger = new Logger(SupportService.name);

  constructor(
    @InjectModel(Support)
    private readonly supportModel: typeof Support,
    @InjectModel(User)
    private readonly userModel: typeof User,
    @InjectModel(Setting)
    private readonly settingModel: typeof Setting,
    private readonly mailerService: MailerService,
    @Inject(mailConfig.KEY)
    private readonly mail: ConfigType<typeof mailConfig>,
  ) {}

  /** Public: logged in → user_id + title + note | guest → name, email, phone + title + note */
  async create(dto: CreateSupportDto) {
    const user = dto.user_id ? await this.userModel.findByPk(dto.user_id) : null;
    if (dto.user_id && !user) throw new NotFoundException('User not found');

    const support = await this.supportModel.create({
      user_id: user?.id ?? null,
      name: user ? null : dto.name,
      email: user ? null : dto.email?.toLowerCase(),
      phone: user ? null : dto.phone,
      title: dto.title,
      note: dto.note,
    });

    // response first, the mail goes out in the background
    setImmediate(() => void this.sendReceivedMail(support, user));

    return { message: 'Your Message has been sent', data: support };
  }

  /** Admin / super admin: newest first, with the logged in user (null → guest). */
  async findAll(query: QuerySupportDto) {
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

  /** Admin / super admin: one note with the logged in user (null → guest). */
  async findOne(id: number) {
    const support = await this.findWithUser(id);
    return { message: 'Support note fetched successfully', data: support };
  }

  /** Admin / super admin: reply mail → user (account email | guest email) → status replied. */
  async reply(id: number, dto: ReplySupportDto) {
    const support = await this.findWithUser(id);

    const to = support.user?.email ?? support.email;
    if (!to) throw new UnprocessableEntityException('No email to reply to');

    await support.update({ status: 'replied', reply: dto.reply, replied_at: new Date() });

    // response first, the mail goes out in the background
    setImmediate(() => void this.sendReplyMail(support, to, dto.reply));

    return { message: 'Reply sent successfully', data: support };
  }

  // Mail failure must not undo the reply → log it only
  private async sendReplyMail(support: Support, to: string, reply: string) {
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
    } catch (error) {
      this.logger.error(`Support reply mail failed (#${support.id})`, error as Error);
    }
  }

  /** "Contact us at …" in the mails → settings.company_email (null → the line is hidden) */
  private async companyEmail() {
    const settings = await this.settingModel.findByPk(SETTINGS_ID, { attributes: ['company_email'] });
    return settings?.company_email ?? null;
  }

  private async findWithUser(id: number) {
    const support = await this.supportModel.findByPk(id, {
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone', 'avatar'] }],
    });
    if (!support) throw new NotFoundException('Support note not found');
    return support;
  }

  // Mail failure must not lose the note → log it only
  private async sendReceivedMail(support: Support, user: User | null) {
    const to = user?.email ?? support.email;
    if (!to) return;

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
    } catch (error) {
      this.logger.error(`Support mail failed (#${support.id})`, error as Error);
    }
  }
}
