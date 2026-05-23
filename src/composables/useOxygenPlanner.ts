import { computed, ref } from 'vue'
import {
  calculateOxygenDemand,
  calculateOxygenSupply,
  calculateRequiredProducers,
  calculateSurplus,
  type OxygenProducer,
} from '../domain/oxygen'
import {
  ALVEO_VERA,
  BASE_DUPE,
  OXYGEN_PRODUCERS,
} from '../data/oxygen-buildings'

export function useOxygenPlanner() {
  const dupeCount = ref(1)
  const selectedProducer = ref<OxygenProducer>(ALVEO_VERA)

  const oxygenDemand = computed(() => calculateOxygenDemand(BASE_DUPE, dupeCount.value))
  const requiredProducers = computed(() => calculateRequiredProducers(BASE_DUPE, dupeCount.value, selectedProducer.value))
  const oxygenSupply = computed(() => calculateOxygenSupply(selectedProducer.value, requiredProducers.value))
  const surplus = computed(() => calculateSurplus(BASE_DUPE, dupeCount.value, selectedProducer.value, requiredProducers.value))

  const status = computed(() => {
    if (surplus.value >= 0) {
      return 'Enough oxygen generated for the current Dupe count.'
    }
    return 'More oxygen producers are required.'
  })

  return {
    dupeCount,
    selectedProducer,
    oxygenDemand,
    requiredProducers,
    oxygenSupply,
    surplus,
    status,
    oxygenProducers: OXYGEN_PRODUCERS,
  }
}
