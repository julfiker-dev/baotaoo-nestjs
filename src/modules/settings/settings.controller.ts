import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { SettingsService } from './settings.service';

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Public()
  @Get()
  find() {
    return this.settingsService.find();
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Post()
  upsert(@Body() dto: UpdateSettingDto) {
    return this.settingsService.upsert(dto);
  }
}
