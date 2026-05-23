import type { OxygenConsumer, OxygenProducer } from '../domain/oxygen'

export const BASE_DUPE: OxygenConsumer = {
  name: 'Base Dupe',
  oxygenConsumptionGPerS: 100,
}

export const ALVEO_VERA: OxygenProducer = {
  name: 'Alveo Vera',
  oxygenProductionGPerS: 30,
}

export const OXYGEN_PRODUCERS = [ALVEO_VERA] as const
export const OXYGEN_CONSUMERS = [BASE_DUPE] as const
