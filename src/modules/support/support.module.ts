import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Setting } from '@/modules/settings/models/setting.model';
import { User } from '@/modules/users/models/user.model';
import { Support } from './models/support.model';
import { SupportController } from './support.controller';
import { SupportService } from './support.service';

@Module({
  imports: [SequelizeModule.forFeature([Support, User, Setting])],
  controllers: [SupportController],
  providers: [SupportService],
})
export class SupportModule {}
