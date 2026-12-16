import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { UpdateSettingDto } from './dto/update-setting.dto';
import { SETTINGS_ID, Setting } from './models/setting.model';

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Setting) private readonly settingModel: typeof Setting,
  ) {}

  async find() {
    const settings = await this.settingModel.findByPk(SETTINGS_ID);
    return { message: 'Settings fetched successfully', data: settings };
  }

  async upsert(dto: UpdateSettingDto) {
    const [settings] = await this.settingModel.upsert({
      id: SETTINGS_ID,
      inside_dhaka: dto.inside_dhaka ?? 0,
      outside_dhaka: dto.outside_dhaka ?? 0,
      company_email: dto.company_email ?? null,
    });
    return { message: 'Settings saved successfully', data: settings };
  }
}
