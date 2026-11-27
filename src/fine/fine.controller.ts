import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

const VALID_TYPES = ['general', 'reserve', 'reference'] as const;

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(@Query('days') daysRaw?: string, @Query('type') type?: string) {
    const days = Number(daysRaw);
    if (
      daysRaw === undefined ||
      daysRaw.trim() === '' ||
      Number.isNaN(days) ||
      !Number.isInteger(days) ||
      days < 0
    ) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!type || !VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    return this.fineService.calculate(days, type);
  }
}