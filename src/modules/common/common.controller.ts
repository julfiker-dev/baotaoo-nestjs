import { Controller, Get, Param, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Public } from '@/common/decorators/public.decorator';
import { CommonService, OptionType } from './common.service';

@ApiTags('Common')
@Controller('common')
export class CommonController {
  constructor(private readonly commonService: CommonService) {}


  @Public()
  @Get('products/search')
  relatedProductSearch(@Query('search') search?: string) {
    return this.commonService.relatedProductSearch(search);
  }

  @Public()
  @Get(':type')
  @ApiParam({ name: 'type', enum: OptionType })
  findOptions(@Param('type', new ParseEnumPipe(OptionType)) type: OptionType) {
    return this.commonService.findOptions(type);
  }
}
