import { AppService } from './app.service';
import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('save')
  async saveData(@Body() body: any) {
    await this.appService.writeJsonFile(body);
    return { message: 'Data saved successfully' };
  }

  @Get('load')
  async loadData() {
    return await this.appService.readJsonFile();
  }
}