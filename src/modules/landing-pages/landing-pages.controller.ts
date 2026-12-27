import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { imageUploadOptions } from '@/common/utils/file-upload.util';
import { CreateGuestOrderDto } from '@/modules/orders/dto/create-order.dto';
import {
  CreateLandingPageDto,
  UpdateLandingPageDto,
  UpdateLandingPageStatusDto,
} from './dto/create-landing-page.dto';
import { QueryLandingPageDto } from './dto/query-landing-page.dto';
import { LandingPagesService } from './landing-pages.service';

@ApiTags('Landing Pages')
@Controller('landing-pages')
export class LandingPagesController {
  constructor(private readonly landingPagesService: LandingPagesService) {}

  // ───────────── admin ─────────────

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Post()
  create(@Body() dto: CreateLandingPageDto, @CurrentUser('sub') userId: string) {
    return this.landingPagesService.create(dto, Number(userId) || null);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin')
  findAllAdmin(@Query() query: QueryLandingPageDto) {
    return this.landingPagesService.findAllAdmin(query);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin/:id')
  findOneAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.landingPagesService.findOneAdmin(id);
  }

  /** A photo from the builder (hero, gallery, logo, …) → { url } */
  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Post('images')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { image: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(FileInterceptor('image', imageUploadOptions))
  uploadImage(@UploadedFile() image?: any) {
    return this.landingPagesService.uploadImage(image);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLandingPageDto) {
    return this.landingPagesService.update(id, dto);
  }

  /** Publish / unpublish */
  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Patch(':id/status')
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLandingPageStatusDto) {
    return this.landingPagesService.updateStatus(id, dto.status);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.landingPagesService.remove(id);
  }

  // ───────────── storefront ─────────────

  /** Published pages: slug + updated_at only (used by the sitemap) */
  @Public()
  @Get('public')
  findPublicLinks() {
    return this.landingPagesService.findPublicLinks();
  }

  @Public()
  @Get('public/:slug')
  findPublic(@Param('slug') slug: string) {
    return this.landingPagesService.findPublic(slug);
  }

  /** Order form on a landing page → guest order for the page's product */
  @Public()
  @Post('public/:slug/orders')
  placeOrder(@Param('slug') slug: string, @Body() dto: CreateGuestOrderDto) {
    return this.landingPagesService.placeOrder(slug, dto);
  }
}
