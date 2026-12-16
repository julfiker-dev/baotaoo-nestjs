var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/adapters/handlebars.adapter';
import { mailConfig } from "../../config/configuration.js";
let MailModule = class MailModule {
};
MailModule = __decorate([
    Module({
        imports: [
            MailerModule.forRootAsync({
                inject: [mailConfig.KEY],
                useFactory: (mail) => ({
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
], MailModule);
export { MailModule };
//# sourceMappingURL=mail.module.js.map