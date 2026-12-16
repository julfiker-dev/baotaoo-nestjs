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
import {
  ApiBody,
  ApiConsumes,
  ApiNotFoundResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { imageUploadOptions } from '@/common/utils/file-upload.util';
import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { QueryBrandDto } from './dto/query-brand.dto';

@ApiTags('Brands')
@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateBrandDto })
  @UseInterceptors(FileInterceptor('logo', imageUploadOptions))
  create(@Body() dto: CreateBrandDto, @UploadedFile() logo?: any) {
    return this.brandsService.create(dto, logo);
  }

  @Public()
  @Get()
  findAll(@Query() query: QueryBrandDto) {
    return this.brandsService.findAll(query);
  }

  @Public()
  @Get(':id')
  @ApiParam({ name: 'id', example: '1' })
  @ApiNotFoundResponse({ description: 'Brand not found' })
  findOne(@Param('id') id: string) {
    return this.brandsService.findOne(id);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateBrandDto })
  @UseInterceptors(FileInterceptor('logo', imageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateBrandDto,
    @UploadedFile() logo?: any,
  ) {
    return this.brandsService.update(id, dto, logo);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.brandsService.remove(id);
  }
}
