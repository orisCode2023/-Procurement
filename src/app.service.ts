import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { promises as fs , readFileSync, createReadStream } from 'fs';
import * as path from 'path';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  private readonly filePath = path.join(__dirname, '..', './data/items.json');
  private readonly filePathTxt = path.join(process.cwd(), './budget/idf-budget.txt');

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

  async readJsonFile() {
    try {
      const fileContent = await fs.readFile(this.filePath, 'utf8');
      return JSON.parse(fileContent);
    } catch (error) {
      console.error('Error reading JSON file:', error);
      throw new InternalServerErrorException('Failed to read JSON file');
    }
  }
  readTxtFile() {
    try {
      const content = readFileSync(this.filePathTxt, 'utf-8');
      return content;
    } catch (error) {
      console.error('Error reading txt file:', error);
      throw new InternalServerErrorException('Failed to read txt file');
    }
  }
  writeTxtFile(data: any){
    try {
      const write = createReadStream(this.filePathTxt);
      write.pipe(data);
      console.log("file written successfully") 
    } catch (error) {
      console.error('Error writing txt file:', error);
      throw new InternalServerErrorException('Failed to write txt file');
    }
  }
}
