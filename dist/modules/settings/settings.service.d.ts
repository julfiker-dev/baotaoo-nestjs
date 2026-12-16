import type { UpdateSettingDto } from './dto/update-setting.dto';
import { Setting } from './models/setting.model';
export declare class SettingsService {
    private readonly settingModel;
    constructor(settingModel: typeof Setting);
    find(): Promise<{
        message: string;
        data: Setting | null;
    }>;
    upsert(dto: UpdateSettingDto): Promise<{
        message: string;
        data: Setting;
    }>;
}
