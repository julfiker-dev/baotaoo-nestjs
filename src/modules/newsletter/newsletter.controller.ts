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
} from '@nestjs/common';
import { ApiNotFoundResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { Public } from '@/common/decorators/public.decorator';
import {
  CreateAllNewsletterDto,
  CreateNewsletterDto,
} from './dto/create-newsletter.dto';
import { QueryNewsletterDto } from './dto/query-newsletter.dto';
import { NewsletterService } from './newsletter.service';

@ApiTags('Newsletter')
@Controller('newsletter')
export class NewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Public()
  @Post()
  create(@Body() dto: CreateNewsletterDto) {
    return this.newsletterService.create(dto);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Post('create-all')
  createAll(@Body() dto: CreateAllNewsletterDto) {
    return this.newsletterService.createAll(dto);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get()
  findAll(@Query() query: QueryNewsletterDto) {
    return this.newsletterService.findAll(query);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get('all/csv')
  findAllCsv() {
    return this.newsletterService.findAllCsv();
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get(':id')
  @ApiParam({ name: 'id', example: '1' })
  @ApiNotFoundResponse({ description: 'Newsletter not found' })
  findOne(@Param('id') id: string) {
    return this.newsletterService.findOne(id);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateNewsletterDto,
  ) {
    return this.newsletterService.update(id, dto);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.newsletterService.remove(id);
  }
}
