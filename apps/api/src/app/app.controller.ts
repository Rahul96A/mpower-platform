import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root() {
    return { name: 'mpower-api', version: '0.1.0', status: 'ok' };
  }
}
