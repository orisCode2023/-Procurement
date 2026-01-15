import { Module } from '@nestjs/common';
import { ItemService } from './item.service';
import { ItemController } from './item.controller';
import { AppService } from 'src/app.service';
import { AppModule } from 'src/app.module';

@Module({
  imports: [AppModule],
  controllers: [ItemController],
  providers: [ItemService],
})
export class ItemModule {}
