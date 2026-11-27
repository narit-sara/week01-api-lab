import { Injectable } from '@nestjs/common';

const SERVICE_CHARGE: Record<string, number> = {
  residential: 40,
  business: 90,
};

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    const firstTier = Math.min(units, 150) * 3;
    const secondTier = Math.max(0, units - 150) * 4;
    const energyCharge = Math.round(firstTier + secondTier);
    const serviceCharge = Math.round(SERVICE_CHARGE[type]);
    const total = Math.round(energyCharge + serviceCharge);

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}