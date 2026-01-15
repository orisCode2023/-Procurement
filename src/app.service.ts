import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  private readonly filePath = path.join(__dirname, '..', './data/items.json');

  async writeJsonFile(data: unknown): Promise<void> {
    try {
      JSON.stringify(data);
      await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log("file written succefully")
    } catch (error) {
      console.error('Error writing JSON file:', error);
      throw new InternalServerErrorException('Failed to write JSON file');
    }
  }

  async readJsonFile (){
    try {
      const fileContent = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(fileContent);
    } catch (error) {
      console.error('Error reading JSON file:', error);
      throw new InternalServerErrorException('Failed to read JSON file');
    }
  }
}
