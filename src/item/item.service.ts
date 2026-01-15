import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { AppService } from 'src/app.service';

@Injectable()
export class ItemService {
  constructor(private readonly appService: AppService) { }


  async findAll() {
    return await this.appService.readJsonFile()
  }

  async findOne(id: number) {
    const data = await this.findAll()
    return data.find(item => item.id === id);
  }

  checkAmount(createItemDto: CreateItemDto) {
    return createItemDto.quantity * createItemDto.pricePerUnit
  }

  async create(createItemDto: CreateItemDto) {
    const data = await this.findAll()
    if (await this.findOne(createItemDto.id)) {
      console.log("this item is already exist")
      const file = Object(this.appService.readTxtFile())
      if ( (file.budget) > this.checkAmount(createItemDto)) {
        const find = data.findIndex(item => item.id === createItemDto.id)
        data[find].quantity += createItemDto.quantity
        await this.appService.writeJsonFile(data)
        console.log("the new quantity written successfully")
        return createItemDto
      }else {
        console.log("there is not enough money")
      }

    } else {
      data.push(createItemDto)
      await this.appService.writeJsonFile(data)
      console.log("the new item written successfully")
      return createItemDto
    }
  }
  remove(id: number) {
    return `This action removes a #${id} item`;
  }
}

