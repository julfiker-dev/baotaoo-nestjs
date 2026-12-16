import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { multiImageUploadOptions } from '@/common/utils/file-upload.util';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductAdminDto, QueryProductDto } from './dto/query-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateSectionStatusDto } from './dto/update-section-status.dto';
import { ProductsService } from './products.service';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateProductDto })
  @UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions))
  create(
    @Body() dto: CreateProductDto,
    @CurrentUser('sub') userId: string,
    @UploadedFiles() files?: any[],
  ) {
    return this.productsService.create(dto, userId, files);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin')
  findAllAdmin(@Query() query: QueryProductAdminDto) {
    return this.productsService.findAllAdmin(query);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin/:idOrSlug')
  findOneAdmin(@Param('idOrSlug') idOrSlug: string) {
    return this.productsService.findOneAdmin(idOrSlug);
  }


  @ApiAuth(Role.ADMIN)
  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateProductDto })
  @UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductDto,
    @UploadedFiles() files?: any[],
  ) {
    return this.productsService.update(id, dto, files);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Put(':id/section-status')
  updateSectionStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSectionStatusDto,
  ) {
    return this.productsService.updateSectionStatus(id, dto);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }

  // ───────────── storefront ─────────────
  @Public()
  @Get()
  findAll(@Query() query: QueryProductDto) {
    return this.productsService.findAllPublic(query);
  }

  @Public()
  @Get(':idOrSlug')
  findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.productsService.findOnePublic(idOrSlug);
  }
}
