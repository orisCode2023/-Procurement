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
  
  async create(createItemDto: CreateItemDto) {
    const data = await this.findAll()
    if (await this.findOne(createItemDto.id)) {
      console.log("this item is already exist")
      const find = data.findIndex(item => item.id === createItemDto.id)
      data[find].quantity += createItemDto.quantity
      await this.appService.writeJsonFile(data)
      return createItemDto
    }
    data.push(createItemDto)
    await this.appService.writeJsonFile(data)
    return createItemDto
  }


  chachAmount(list: object[]): number {
    let amount: number = 0
    for (let i = 0; i < list.length; i++) {
      const finalPrice: number = (list[0][i].quantity * list[0][i].pricePerUnit)
      amount += finalPrice
    }
    return amount
  }



  remove(id: number) {
    return `This action removes a #${id} item`;
  }
}

