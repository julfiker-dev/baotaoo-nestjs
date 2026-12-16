import { UpdateSettingDto } from './dto/update-setting.dto';
import { SettingsService } from './settings.service';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    find(): Promise<{
        message: string;
        data: import("./models/setting.model").Setting | null;
    }>;
    upsert(dto: UpdateSettingDto): Promise<{
        message: string;
        data: import("./models/setting.model").Setting;
    }>;
}
