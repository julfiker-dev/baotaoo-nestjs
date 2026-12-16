import { join } from 'node:path';
import { Module } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/adapters/handlebars.adapter';
import { mailConfig } from '@/config/configuration';

@Module({
  imports: [
    MailerModule.forRootAsync({
      inject: [mailConfig.KEY],
      useFactory: (mail: ConfigType<typeof mailConfig>) => ({
        transport: {
          host: mail.host,
          port: mail.port,
          secure: mail.port === 465,
          auth: { user: mail.user, pass: mail.password },
        },
        defaults: { from: mail.from },
        template: {
          dir: join(import.meta.dirname, 'templates'),
          adapter: new HandlebarsAdapter(undefined, { inlineCssEnabled: false }),
          options: { strict: true },
        },
      }),
    }),
  ],
})
export class MailModule {}
