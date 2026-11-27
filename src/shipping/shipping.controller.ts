import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

const VALID_ZONES = ['bangkok', 'north', 'south'] as const;

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  getShipping(@Query('weight') weightRaw?: string, @Query('zone') zone?: string) {
    const weight = Number(weightRaw);
    if (
      weightRaw === undefined ||
      weightRaw.trim() === '' ||
      Number.isNaN(weight) ||
      !Number.isFinite(weight) ||
      weight <= 0
    ) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    if (!zone || !VALID_ZONES.includes(zone as (typeof VALID_ZONES)[number])) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    return this.shippingService.calculate(weight, zone);
  }
}