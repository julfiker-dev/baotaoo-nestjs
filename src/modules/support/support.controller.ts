import {
  Body,
  Controller,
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
import { CreateSupportDto } from './dto/create-support.dto';
import { QuerySupportDto } from './dto/query-support.dto';
import { ReplySupportDto } from './dto/reply-support.dto';
import { SupportService } from './support.service';

@ApiTags('Support')
@Controller('support')
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Public()
  @Post()
  create(@Body() dto: CreateSupportDto) {
    return this.supportService.create(dto);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get()
  findAll(@Query() query: QuerySupportDto) {
    return this.supportService.findAll(query);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Get(':id')
  @ApiParam({ name: 'id', example: '1' })
  @ApiNotFoundResponse({ description: 'Support note not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.supportService.findOne(id);
  }

  @ApiAuth(Role.ADMIN, Role.SUPER_ADMIN)
  @Patch(':id/reply')
  @ApiParam({ name: 'id', example: '1' })
  @ApiNotFoundResponse({ description: 'Support note not found' })
  reply(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReplySupportDto,
  ) {
    return this.supportService.reply(id, dto);
  }
}
