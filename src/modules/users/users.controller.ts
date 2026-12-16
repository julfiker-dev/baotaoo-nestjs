import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiParam, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { imageUploadOptions } from '@/common/utils/file-upload.util';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyOtpDto,
} from './dto/password.dto';
import { CreateAdminDto, RegisterDto } from './dto/register.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { BlockUserDto } from './dto/block-user.dto';
import { QueryAdminDto } from './dto/query-admin.dto';
import { QueryUserOrdersDto } from './dto/query-user-orders.dto';
import { UsersService } from './users.service';

const strict_throttle = { default: { limit: 5, ttl: 60_000 } };

@ApiTags('Users')
@Controller('auth')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.usersService.register(dto);
  }

  @Public()
  @Throttle(strict_throttle)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.usersService.login(dto);
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refresh(@Body() dto: RefreshTokenDto) {
    return this.usersService.refresh(dto);
  }

  @Public()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Body() dto: RefreshTokenDto) {
    return this.usersService.logout(dto);
  }

  @ApiAuth()
  @Get('profile/stats')
  getStats(@CurrentUser('sub') userId: string) {
    return this.usersService.getStats(userId);
  }

  @ApiAuth()
  @Get('profile')
  getProfile(@CurrentUser('sub') userId: string) {
    return this.usersService.getProfile(userId);
  }

  @ApiAuth()
  @Patch('profile')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateProfileDto })
  @UseInterceptors(FileInterceptor('avatar', imageUploadOptions))
  updateProfile(
    @CurrentUser('sub') userId: string,
    @Body() dto: UpdateProfileDto,
    @UploadedFile() avatar?: any,
  ) {
    return this.usersService.updateProfile(userId, dto, avatar);
  }

  @Public()
  @Throttle(strict_throttle)
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.usersService.forgotPassword(dto);
  }

  @Public()
  @Throttle(strict_throttle)
  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.usersService.verifyOtp(dto);
  }

  @Public()
  @Throttle(strict_throttle)
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.usersService.resetPassword(dto);
  }

  @ApiAuth()
  @Patch('change-password')
  changePassword(
    @CurrentUser('sub') userId: string,
    @CurrentUser('sid') sessionId: number | undefined,
    @Body() dto: ChangePasswordDto,
  ) {
    return this.usersService.changePassword(userId, sessionId, dto);
  }

  @ApiAuth(Role.SUPER_ADMIN)
  @Post('admin/create')
  createAdmin(@Body() dto: CreateAdminDto) {
    return this.usersService.createAdmin(dto);
  }

  @ApiAuth(Role.SUPER_ADMIN)
  @Get('admin/list')
  findAll(@Query() query: QueryAdminDto) {
    return this.usersService.findAll(query);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('list/:type')
  @ApiParam({ name: 'type', enum: [Role.CUSTOMER, Role.GUEST] })
  findUsers(
    @Param('type', new ParseEnumPipe({ CUSTOMER: Role.CUSTOMER, GUEST: Role.GUEST }))
    type: Role.CUSTOMER | Role.GUEST,
    @Query() query: QueryAdminDto,
  ) {
    return this.usersService.findUsers(type, query);
  }



  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('list/guestORcustomer/details/:id')
  findUserDetails(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: QueryUserOrdersDto,
  ) {
    return this.usersService.findUserDetails(id, query);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Patch('block/:id')
  blockUser(@Param('id', ParseIntPipe) id: number, @Body() dto: BlockUserDto) {
    return this.usersService.blockUser(id, dto);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Delete('delete/:id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }
}
