import { Injectable } from '@nestjs/common';

const FINE_RATE: Record<string, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    const chargeableDays = Math.max(0, days - 3);
    const rate = FINE_RATE[type];
    const total = Math.min(500, Math.round(chargeableDays * rate));

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}