import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { imageUploadOptions } from '@/common/utils/file-upload.util';
import {
  CreatePromotionBannerDto,
  UpdatePromotionBannerDto,
} from './dto/create-promotion-banner.dto';
import { PromotionBannersService } from './promotion-banners.service';

@ApiTags('Promotion Banners')
@Controller('promotion-banners')
export class PromotionBannersController {
  constructor(private readonly bannersService: PromotionBannersService) {}

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreatePromotionBannerDto })
  @UseInterceptors(FileInterceptor('image', imageUploadOptions))
  create(@Body() dto: CreatePromotionBannerDto, @UploadedFile() image?: any) {
    return this.bannersService.create(dto, image);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get('admin')
  findAllAdmin() {
    return this.bannersService.findAllAdmin();
  }

  @Public()
  @Get()
  findAll() {
    return this.bannersService.findAllPublic();
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdatePromotionBannerDto })
  @UseInterceptors(FileInterceptor('image', imageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePromotionBannerDto,
    @UploadedFile() image?: any,
  ) {
    return this.bannersService.update(id, dto, image);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bannersService.remove(id);
  }
}
