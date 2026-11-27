import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

const VALID_TYPES = ['residential', 'business'] as const;

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(@Query('units') unitsRaw?: string, @Query('type') type?: string) {
    const units = Number(unitsRaw);
    if (
      unitsRaw === undefined ||
      unitsRaw.trim() === '' ||
      Number.isNaN(units) ||
      !Number.isInteger(units) ||
      units < 0
    ) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    if (!type || !VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    return this.electricityService.calculate(units, type);
  }
}