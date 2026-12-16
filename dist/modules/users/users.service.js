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
import { ForbiddenException, Inject, Injectable, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import bcrypt from 'bcryptjs';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { throwFieldError } from "../../common/utils/app-error.js";
import { jwtConfig, mailConfig } from "../../config/configuration.js";
import { MailerService } from '@nestjs-modules/mailer';
import { StorageService } from "../../shared/storage/storage.service.js";
import { varify_type, } from "./dto/password.dto.js";
import { literal, Op } from 'sequelize';
import { OrderPayment } from "../orders/models/order-payment.model.js";
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { User } from "./models/user.model.js";
import { UserSession } from "./models/user-session.model.js";
import { Role } from "../../common/constants/role.enum.js";
import { Order } from "../orders/models/order.model.js";
import { ORDER_NO_OFFSET, OrderStatus } from "../orders/order.constants.js";
const salt_rounds = 10;
let UsersService = class UsersService {
    constructor(userModel, sessionModel, orderModel, jwtService, mailerService, storageService, jwt, mail) {
        this.userModel = userModel;
        this.sessionModel = sessionModel;
        this.orderModel = orderModel;
        this.jwtService = jwtService;
        this.mailerService = mailerService;
        this.storageService = storageService;
        this.jwt = jwt;
        this.mail = mail;
    }
    async register(dto) {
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
        return { message: 'User registered successfully', data: user };
    }
    async login(dto) {
        const user = await this.userModel
            .scope('withSecrets')
            .findOne({ where: { email: dto.email.toLowerCase() } });
        if (!user) {
            throwFieldError('Invalid credentials', [
                { field: 'email', message: 'No account found with this email' },
            ]);
        }
        else if (!(await bcrypt.compare(dto.password, user.password))) {
            throwFieldError('Invalid credentials', [
                { field: 'password', message: 'Password not match' },
            ]);
        }
        else if (!user.is_active) {
            throw new UnauthorizedException(user.block_reason
                ? `Your account has been blocked: ${user.block_reason}`
                : 'Your account has been deactivated');
        }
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
                user: await this.userModel.findByPk(user.id),
            },
        };
    }
    async refresh({ refreshToken }) {
        const payload = await this.verifyRefreshToken(refreshToken);
        const sessionExpired = new UnauthorizedException('Session expired, please log in again');
        const session = await this.sessionModel.findOne({
            where: { id: payload?.sid ?? 0, user_id: payload?.sub ?? 0 },
        });
        if (!session)
            throw sessionExpired;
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
    async logout({ refreshToken }) {
        const payload = await this.verifyRefreshToken(refreshToken);
        if (payload) {
            await this.sessionModel.destroy({
                where: { id: payload.sid, token_hash: hashToken(refreshToken) },
            });
        }
        return { message: 'Logged out successfully', data: null };
    }
    async getStats(userId) {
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
    async getProfile(userId) {
        const user = await this.userModel.findByPk(userId);
        if (!user)
            throw new NotFoundException('User not found');
        return { message: 'Profile fetched successfully', data: user };
    }
    async updateProfile(userId, dto, avatar) {
        const user = await this.userModel.findByPk(userId);
        if (!user)
            throw new NotFoundException('User not found');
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
        }
        catch (error) {
            await this.storageService.remove(uploaded?.key);
            throw error;
        }
        if (uploaded)
            await this.storageService.remove(previousAvatar);
        return { message: 'Profile updated successfully', data: user };
    }
    async forgotPassword(dto) {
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
                otp_expires_at: new Date(Date.now() + this.jwt.otpExpiresMinutes * 60_000),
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
        return {
            message: 'If an account exists for this email, an OTP has been sent',
            data: { email: dto.email },
        };
    }
    async verifyOtp(dto) {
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
            const resetToken = await this.signToken({ sub: String(user.id), role: user.role, purpose: 'password_reset' }, this.jwt.resetExpiresIn);
            return {
                message: 'OTP verified successfully',
                data: { reset_token: resetToken, type: varify_type.PASSWORD },
            };
        }
        else if (dto.type === varify_type.EMAIL) {
            await user.update({ is_email_verified: true });
            return { message: 'email verified successfully' };
        }
        else if (dto.type === varify_type.PHONE) {
            await user.update({ is_phone_verified: true });
            return { message: 'phone verified successfully' };
        }
    }
    async resetPassword(dto) {
        let payload;
        try {
            payload = await this.jwtService.verifyAsync(dto.token);
        }
        catch {
            throw new UnauthorizedException('Reset token is invalid or expired');
        }
        if (payload.purpose !== 'password_reset') {
            throw new UnauthorizedException('Invalid token type');
        }
        const user = await this.userModel.findByPk(payload.sub);
        if (!user)
            throw new NotFoundException('User not found');
        await user.update({
            password: await bcrypt.hash(dto.password, salt_rounds),
        });
        await this.sessionModel.destroy({ where: { user_id: user.id } });
        return { message: 'Password reset successfully', data: null };
    }
    async changePassword(userId, sessionId, dto) {
        const user = await this.userModel.scope('withSecrets').findByPk(userId);
        if (!user)
            throw new UnauthorizedException('User not found');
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
        }
        else if (dto.new_password !== dto.confirm_password) {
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
    async createAdmin(dto) {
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
        return { message: 'Admin created successfully', data: user };
    }
    async findAll(query) {
        const { page, limit, search, status } = query;
        const where = { role: Role.ADMIN };
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
            ];
        }
        else if (status === 'active') {
            where.is_active = true;
        }
        else if (status === 'inactive') {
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
    async findUsers(type, query) {
        const { page, limit, search, status } = query;
        const where = { role: type };
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
            ];
        }
        else if (status === 'active') {
            where.is_active = true;
        }
        else if (status === 'inactive') {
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
    async findUserDetails(id, { page, limit, search, status }) {
        const user = await this.userModel.findOne({ where: { id } });
        if (!user)
            throw new NotFoundException('User not found');
        const where = [{ user_id: id }];
        if (status)
            where.push({ status });
        if (search) {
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
    async blockUser(userId, dto) {
        const user = await this.userModel.findByPk(userId);
        if (!user)
            throw new NotFoundException('User not found');
        const block = dto.type === 'block';
        await user.update({
            is_active: !block,
            block_reason: block ? dto.block_reason : null,
        });
        if (block)
            await this.sessionModel.destroy({ where: { user_id: user.id } });
        return {
            message: block
                ? 'User blocked successfully'
                : 'User unblocked successfully',
            data: user,
        };
    }
    async deleteUser(userId) {
        const user = await this.userModel.findByPk(userId, { paranoid: false });
        if (!user)
            throw new NotFoundException('User not found');
        if (user.role !== Role.CUSTOMER && user.role !== Role.GUEST) {
            throw new ForbiddenException('Only customer and guest users can be deleted');
        }
        await user.destroy({ force: true });
        return { message: 'User deleted successfully', data: null };
    }
    async issueTokens(user, session) {
        const payload = { sub: String(user.id), role: user.role, sid: session.id };
        const accessToken = await this.signToken({ ...payload, purpose: 'access' }, this.jwt.accessTokenExpiresIn);
        const refreshToken = await this.signToken({ ...payload, purpose: 'refresh' }, this.jwt.refreshTokenExpiresIn);
        const { exp } = this.jwtService.decode(refreshToken);
        await session.update({
            token_hash: hashToken(refreshToken),
            expires_at: new Date(exp * 1000),
        });
        return { accessToken, refreshToken };
    }
    async verifyRefreshToken(token) {
        try {
            const payload = await this.jwtService.verifyAsync(token);
            return payload.purpose === 'refresh' ? payload : null;
        }
        catch {
            return null;
        }
    }
    signToken(payload, expiresIn) {
        return this.jwtService.signAsync(payload, {
            expiresIn: expiresIn,
            jwtid: randomUUID(),
        });
    }
};
UsersService = __decorate([
    Injectable(),
    __param(0, InjectModel(User)),
    __param(1, InjectModel(UserSession)),
    __param(2, InjectModel(Order)),
    __param(6, Inject(jwtConfig.KEY)),
    __param(7, Inject(mailConfig.KEY)),
    __metadata("design:paramtypes", [Object, Object, Object, JwtService,
        MailerService,
        StorageService, void 0, void 0])
], UsersService);
export { UsersService };
const hashToken = (token) => createHash('sha256').update(token).digest('hex');
//# sourceMappingURL=users.service.js.map