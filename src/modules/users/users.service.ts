import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService, type JwtSignOptions } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import bcrypt from 'bcryptjs';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import type { ServiceResponse } from '@/common/interfaces/api-response.interface';
import type { JwtPayload } from '@/common/interfaces/jwt-payload.interface';
import { throwFieldError } from '@/common/utils/app-error';
import { jwtConfig, mailConfig } from '@/config/configuration';
import { MailerService } from '@nestjs-modules/mailer';
import { StorageService } from '@/shared/storage/storage.service';
import type { LoginDto } from './dto/login.dto';
import type { RefreshTokenDto } from './dto/refresh-token.dto';
import {
  varify_type,
  type ChangePasswordDto,
  type ForgotPasswordDto,
  type ResetPasswordDto,
  type VerifyOtpDto,
} from './dto/password.dto';
import type { CreateAdminDto, RegisterDto } from './dto/register.dto';
import type { UpdateProfileDto } from './dto/update-profile.dto';
import type { BlockUserDto } from './dto/block-user.dto';
import type { QueryAdminDto } from './dto/query-admin.dto';
import { literal, Op, type WhereOptions } from 'sequelize';
import type { QueryUserOrdersDto } from './dto/query-user-orders.dto';
import { OrderPayment } from '../orders/models/order-payment.model';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { User } from './models/user.model';
import { UserSession } from './models/user-session.model';
import { Role } from '@/common/constants/role.enum';
import { Order } from '../orders/models/order.model';
import { ORDER_NO_OFFSET, OrderStatus } from '../orders/order.constants';

const salt_rounds = 10;

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(UserSession) private readonly sessionModel: typeof UserSession,
    @InjectModel(Order) private readonly orderModel: typeof Order,
    private readonly jwtService: JwtService,
    private readonly mailerService: MailerService,
    private readonly storageService: StorageService,
    @Inject(jwtConfig.KEY)
    private readonly jwt: ConfigType<typeof jwtConfig>,
    @Inject(mailConfig.KEY)
    private readonly mail: ConfigType<typeof mailConfig>,
  ) {}

  async register(dto: RegisterDto): Promise<ServiceResponse<User>> {
    const email = dto.email.toLowerCase();
    if (await this.userModel.findOne({ where: { email } })) {
      throwFieldError('Email already exists', [
        { field: 'email', message: 'Email already exists' },
      ]);
    }

    const { id } = await this.userModel.create({
      name: dto.name,
      email,
      phone: dto.phone ?? null,
      role: dto.role ?? Role.CUSTOMER,
      password: await bcrypt.hash(dto.password, salt_rounds),
    });
    const user = await this.userModel.findByPk(id);
    return { message: 'User registered successfully', data: user! };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel
      .scope('withSecrets')
      .findOne({ where: { email: dto.email.toLowerCase() } });

    if (!user) {
      throwFieldError('Invalid credentials', [
        { field: 'email', message: 'No account found with this email' },
      ]);
    } else if (!(await bcrypt.compare(dto.password, user.password))) {
      throwFieldError('Invalid credentials', [
        { field: 'password', message: 'Password not match' },
      ]);
    } else if (!user.is_active) {
      throw new UnauthorizedException(
        user.block_reason
          ? `Your account has been blocked: ${user.block_reason}`
          : 'Your account has been deactivated',
      );
    }

    // expired sessions of this user are no longer needed
    await this.sessionModel.destroy({
      where: { user_id: user.id, expires_at: { [Op.lt]: new Date() } },
    });
    const session = await this.sessionModel.create({
      user_id: user.id,
      token_hash: '',
      expires_at: new Date(),
    });

    return {
      message: 'Logged in successfully',
      data: {
        ...(await this.issueTokens(user, session)),
        tokenType: 'Bearer',
        // Default scope: never send password/OTP back to the client.
        user: await this.userModel.findByPk(user.id),
      },
    };
  }

  /**
   * Valid refresh token → new access + refresh token (the old refresh token stops working).
   * An old refresh token sent again = it was stolen → the whole session is removed.
   */
  async refresh({ refreshToken }: RefreshTokenDto) {
    const payload = await this.verifyRefreshToken(refreshToken);
    const sessionExpired = new UnauthorizedException('Session expired, please log in again');

    const session = await this.sessionModel.findOne({
      where: { id: payload?.sid ?? 0, user_id: payload?.sub ?? 0 },
    });
    if (!session) throw sessionExpired;

    if (session.token_hash !== hashToken(refreshToken)) {
      await session.destroy();
      throw sessionExpired;
    }

    const user = await this.userModel.findByPk(session.user_id);
    if (!user?.is_active) {
      await session.destroy();
      throw sessionExpired;
    }

    return {
      message: 'Token refreshed successfully',
      data: await this.issueTokens(user, session),
    };
  }

  async logout({ refreshToken }: RefreshTokenDto) {
    const payload = await this.verifyRefreshToken(refreshToken);
    if (payload) {
      await this.sessionModel.destroy({
        where: { id: payload.sid, token_hash: hashToken(refreshToken) },
      });
    }
    return { message: 'Logged out successfully', data: null };
  }

  async getStats(userId: string) {
    const user_id = Number(userId);
    const [total, delivered, cancelled] = await Promise.all([
      this.orderModel.count({ where: { user_id } }),
      this.orderModel.count({ where: { user_id, status: OrderStatus.DELIVERED } }),
      this.orderModel.count({ where: { user_id, status: OrderStatus.CANCELLED } }),
    ]);

    return {
      message: 'Stats fetched successfully',
      data: { total_orders: total, delivered, cancelled },
    };
  }

  async getProfile(userId: string): Promise<ServiceResponse<User>> {
    const user = await this.userModel.findByPk(userId);
    if (!user) throw new NotFoundException('User not found');

    return { message: 'Profile fetched successfully', data: user };
  }

  async updateProfile(
    userId: string,
    dto: UpdateProfileDto,
    avatar?: any,
  ): Promise<ServiceResponse<User>> {
    const user = await this.userModel.findByPk(userId);
    if (!user) throw new NotFoundException('User not found');
    const previousAvatar = user.avatar;

    const uploaded = avatar
      ? await this.storageService.upload('users', avatar)
      : null;

    try {
      await user.update({
        name: dto.name,
        phone: dto.phone,
        address: dto.address,
        ...(uploaded && { avatar: uploaded.url }),
      });
    } catch (error) {
      await this.storageService.remove(uploaded?.key);
      throw error;
    }

    if (uploaded) await this.storageService.remove(previousAvatar);

    return { message: 'Profile updated successfully', data: user };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userModel
      .scope('withSecrets')
      .findOne({ where: { email: dto.email.toLowerCase() } });

    if (!user) {
      throwFieldError('Invalid credentials', [
        { field: 'email', message: 'No account found with this email' },
      ]);
    }

    if (user?.is_active) {
      const otp = randomInt(100000, 1000000).toString();
      await user.update({
        otp,
        otp_expires_at: new Date(
          Date.now() + this.jwt.otpExpiresMinutes * 60_000,
        ),
      });

      const frontendurl = `${this.mail.url}/auth/varify-otp?email=${encodeURIComponent(user.email)}`;

      await this.mailerService.sendMail({
        to: user.email,
        subject: 'Your password reset code',
        template: 'reset-password',
        context: {
          frontendurl,
          name: user.name,
          code: otp,
          time: this.jwt.otpExpiresMinutes,
          year: new Date().getFullYear(),
        },
      });
    }

    // Identical response whether or not the email exists.
    return {
      message: 'If an account exists for this email, an OTP has been sent',
      data: { email: dto.email },
    };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const user = await this.userModel
      .scope('withSecrets')
      .findOne({ where: { email: dto.email.toLowerCase() } });

    if (!user?.otp || !user.otp_expires_at) {
      throwFieldError('Invalid OTP');
    }

    if (user.otp_expires_at.getTime() <= Date.now()) {
      await user.update({ otp: null, otp_expires_at: null });
      throwFieldError('OTP has expired, please request a new one');
    }

    if (dto.otp !== user.otp) {
      throwFieldError('Invalid OTP');
    }
    await user.update({ otp: null, otp_expires_at: null });

    if (dto.type === varify_type.PASSWORD) {
      const resetToken = await this.signToken(
        { sub: String(user.id), role: user.role, purpose: 'password_reset' },
        this.jwt.resetExpiresIn,
      );

      return {
        message: 'OTP verified successfully',
        data: { reset_token: resetToken, type: varify_type.PASSWORD },
      };
    } else if (dto.type === varify_type.EMAIL) {
      await user.update({ is_email_verified: true });
      return { message: 'email verified successfully' };
    } else if (dto.type === varify_type.PHONE) {
      await user.update({ is_phone_verified: true });
      return { message: 'phone verified successfully' };
    }
  }

  async resetPassword(dto: ResetPasswordDto) {
    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(dto.token);
    } catch {
      throw new UnauthorizedException('Reset token is invalid or expired');
    }
    if (payload.purpose !== 'password_reset') {
      throw new UnauthorizedException('Invalid token type');
    }

    const user = await this.userModel.findByPk(payload.sub);
    if (!user) throw new NotFoundException('User not found');

    await user.update({
      password: await bcrypt.hash(dto.password, salt_rounds),
    });
    await this.sessionModel.destroy({ where: { user_id: user.id } });

    return { message: 'Password reset successfully', data: null };
  }

  /** Other devices are logged out, this one (`sessionId`) stays logged in. */
  async changePassword(userId: string, sessionId: number | undefined, dto: ChangePasswordDto) {
    const user = await this.userModel.scope('withSecrets').findByPk(userId);
    if (!user) throw new UnauthorizedException('User not found');

    if (!(await bcrypt.compare(dto.current_password, user.password))) {
      throwFieldError('Current password is incorrect', [
        { field: 'current_password', message: 'Current password is incorrect' },
      ]);
    }
    if (dto.current_password === dto.new_password) {
      throwFieldError('New password must be different', [
        {
          field: 'new_password',
          message: 'New password must differ from the current one',
        },
      ]);
    } else if (dto.new_password !== dto.confirm_password) {
      throwFieldError('Passwords do not match', [
        {
          field: 'confirm_password',
          message: 'Passwords do not match',
        },
      ]);
    }

    await user.update({
      password: await bcrypt.hash(dto.new_password, salt_rounds),
    });
    await this.sessionModel.destroy({
      where: { user_id: user.id, id: { [Op.ne]: sessionId ?? 0 } },
    });
    return { message: 'Password changed successfully', data: null };
  }

  async createAdmin(dto: CreateAdminDto): Promise<ServiceResponse<User>> {
    const email = dto.email.toLowerCase();
    if (await this.userModel.findOne({ where: { email } })) {
      throwFieldError('Email already exists', [
        { field: 'email', message: 'Email already exists' },
      ]);
    }

    const { id } = await this.userModel.create({
      name: dto.name,
      email,
      phone: dto.phone ?? null,
      role: Role.ADMIN,
      password: await bcrypt.hash(dto.password, salt_rounds),
    });

    const user = await this.userModel.findByPk(id);
    return { message: 'Admin created successfully', data: user! };
  }

  async findAll(query: QueryAdminDto) {
    const { page, limit, search, status } = query;

    const where: any = { role: Role.ADMIN };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    } else if (status === 'active') {
      where.is_active = true;
    } else if (status === 'inactive') {
      where.is_active = false;
    }

    const { rows, count } = await this.userModel.findAndCountAll({
      where,
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Admins fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  async findUsers(type: Role.CUSTOMER | Role.GUEST, query: QueryAdminDto) {
    const { page, limit, search, status } = query;

    const where: any = { role: type };

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    } else if (status === 'active') {
      where.is_active = true;
    } else if (status === 'inactive') {
      where.is_active = false;
    }

    const { rows, count } = await this.userModel.findAndCountAll({
      where,
      ...paginationOptions(page, limit),
    });

    return {
      message: 'Users fetched successfully',
      data: rows,
      meta: paginationMeta(page, limit, count),
    };
  }

  /** Admin → one customer/guest: profile, order stats and their orders (paginated) */
  async findUserDetails(
    id: number,
    { page, limit, search, status }: QueryUserOrdersDto,
  ) {
    const user = await this.userModel.findOne({ where: { id} });
    if (!user) throw new NotFoundException('User not found');

    const where: WhereOptions[] = [{ user_id: id }];
    if (status) where.push({ status });
    if (search) {
      // "SB10000012" / "10000012" → order id 12
      const match = /^(?:SB)?(\d{8,})$/i.exec(search.trim());
      const orderId = match ? Number(match[1]) - ORDER_NO_OFFSET : 0;
      where.push({ id: orderId > 0 ? orderId : -1 });
    }

    const [orders, totalOrders, delivered, cancelled, totalSpent] = await Promise.all([
      this.orderModel.findAndCountAll({
        where: { [Op.and]: where },
        attributes: {
          include: [
            [
              literal('(SELECT COUNT(*) FROM order_items WHERE order_items.order_id = `Order`.`id`)'),
              'items_count',
            ],
          ],
        },
        include: [
          {
            // latest payment only (an order can have retries)
            model: OrderPayment,
            as: 'payments',
            attributes: ['id', 'method', 'status', 'amount'],
            separate: true,
            order: [['id', 'DESC']],
          },
        ],
        distinct: true,
        ...paginationOptions(page, limit),
      }),
      this.orderModel.count({ where: { user_id: id } }),
      this.orderModel.count({ where: { user_id: id, status: OrderStatus.DELIVERED } }),
      this.orderModel.count({ where: { user_id: id, status: OrderStatus.CANCELLED } }),
      // money actually spent → cancelled orders are not counted
      this.orderModel.sum('total', {
        where: { user_id: id, status: { [Op.ne]: OrderStatus.CANCELLED } },
      }),
    ]);

    return {
      message: 'User details fetched successfully',
      data: {
        user,
        stats: {
          total_orders: totalOrders,
          delivered,
          cancelled,
          total_spent: Math.round(Number(totalSpent ?? 0) * 100) / 100,
        },
        orders: orders.rows,
      },
      meta: paginationMeta(page, limit, orders.count),
    };
  }

  async blockUser(
    userId: number,
    dto: BlockUserDto,
  ): Promise<ServiceResponse<User>> {
    const user = await this.userModel.findByPk(userId);
    if (!user) throw new NotFoundException('User not found');

    const block = dto.type === 'block';
    await user.update({
      is_active: !block,
      block_reason: block ? dto.block_reason : null,
    });
    // blocked → logged out of every device (within the access token's 15 min)
    if (block) await this.sessionModel.destroy({ where: { user_id: user.id } });

    return {
      message: block
        ? 'User blocked successfully'
        : 'User unblocked successfully',
      data: user,
    };
  }

  async deleteUser(userId: number) {
    const user = await this.userModel.findByPk(userId, { paranoid: false });
    if (!user) throw new NotFoundException('User not found');

    if (user.role !== Role.CUSTOMER && user.role !== Role.GUEST) {
      throw new ForbiddenException('Only customer and guest users can be deleted');
    }

    await user.destroy({ force: true });

    return { message: 'User deleted successfully', data: null };
  }

  /** Access + refresh token for the session; the session keeps only the new refresh token's hash. */
  private async issueTokens(user: User, session: UserSession) {
    const payload = { sub: String(user.id), role: user.role, sid: session.id };
    const accessToken = await this.signToken(
      { ...payload, purpose: 'access' },
      this.jwt.accessTokenExpiresIn,
    );
    const refreshToken = await this.signToken(
      { ...payload, purpose: 'refresh' },
      this.jwt.refreshTokenExpiresIn,
    );

    const { exp } = this.jwtService.decode<{ exp: number }>(refreshToken);
    await session.update({
      token_hash: hashToken(refreshToken),
      expires_at: new Date(exp * 1000),
    });

    return { accessToken, refreshToken };
  }

  /** Payload of a valid refresh token, otherwise null. */
  private async verifyRefreshToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
      return payload.purpose === 'refresh' ? payload : null;
    } catch {
      return null;
    }
  }

  /** `jwtid` → every token is different, even two signed in the same second. */
  private signToken(payload: JwtPayload, expiresIn: string) {
    return this.jwtService.signAsync(payload, {
      expiresIn: expiresIn as JwtSignOptions['expiresIn'],
      jwtid: randomUUID(),
    });
  }
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');
