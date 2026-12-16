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
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { multiImageUploadOptions } from '@/common/utils/file-upload.util';
import { CreateVariationDto } from './dto/create-variation.dto';
import { QueryVariationDto } from './dto/query-variation.dto';
import { VariationsService } from './variations.service';


@ApiTags('Variations')
@ApiAuth(Role.ADMIN)
@Controller('variations')
export class VariationsController {
  constructor(private readonly variationsService: VariationsService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateVariationDto })
  @UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions))
  create(@Body() dto: CreateVariationDto, @UploadedFiles() files?: any[]) {
    return this.variationsService.create(dto, files);
  }

  @Get()
  findAll(@Query() query: QueryVariationDto) {
    return this.variationsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.variationsService.findOne(id);
  }

  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateVariationDto })
  @UseInterceptors(AnyFilesInterceptor(multiImageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateVariationDto,
    @UploadedFiles() files?: any[],
  ) {
    return this.variationsService.update(id, dto, files);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.variationsService.remove(id);
  }
}
