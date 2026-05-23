export interface OxygenConsumer {
  name: string
  oxygenConsumptionGPerS: number
}

export interface OxygenProducer {
  name: string
  oxygenProductionGPerS: number
}

export function calculateOxygenDemand(consumer: OxygenConsumer, dupeCount: number): number {
  return Math.max(0, consumer.oxygenConsumptionGPerS * dupeCount)
}

export function calculateOxygenSupply(producer: OxygenProducer, producerCount: number): number {
  return Math.max(0, producer.oxygenProductionGPerS * producerCount)
}

export function calculateRequiredProducers(
  consumer: OxygenConsumer,
  dupeCount: number,
  producer: OxygenProducer,
): number {
  const demand = calculateOxygenDemand(consumer, dupeCount)
  if (producer.oxygenProductionGPerS <= 0) {
    return 0
  }
  return Math.ceil(demand / producer.oxygenProductionGPerS)
}

export function calculateSurplus(
  consumer: OxygenConsumer,
  dupeCount: number,
  producer: OxygenProducer,
  producerCount: number,
): number {
  return calculateOxygenSupply(producer, producerCount) - calculateOxygenDemand(consumer, dupeCount)
}
