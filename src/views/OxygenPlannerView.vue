<template>
  <section class="card">
    <h2>Oxygen Planner</h2>
    <p>Calculate the number of Alveo Vera plants required to support one or more Duplicants.</p>

    <div class="result-row">
      <div>
        <label for="dupe-count">Duplicant count</label>
        <input
          id="dupe-count"
          type="number"
          min="1"
          max="20"
          v-model.number="dupeCount"
        />
      </div>

      <div>
        <label for="producer-select">Oxygen producer</label>
        <select id="producer-select" v-model="selectedProducer">
          <option
            v-for="producer in oxygenProducers"
            :key="producer.name"
            :value="producer"
          >
            {{ producer.name }}
          </option>
        </select>
      </div>
    </div>

    <div class="card">
      <h3>Results</h3>
      <p class="result-stat">
        Oxygen demand: <span class="result-value">{{ oxygenDemand.toFixed(3) }} g/s</span>
      </p>
      <p class="result-stat">
        Required {{ selectedProducer.name }} count: <span class="result-value">{{ requiredProducers.toFixed(3) }}</span>
      </p>
      <p class="result-stat">
        Total oxygen supply: <span class="result-value">{{ oxygenSupply.toFixed(3) }} g/s</span>
      </p>
      <p class="result-stat">
        Surplus / deficit: <span class="result-value">{{ surplus.toFixed(3) }} g/s</span>
      </p>
      <p class="status-chip">{{ status }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useOxygenPlanner } from '../composables/useOxygenPlanner'

const {
  dupeCount,
  selectedProducer,
  oxygenDemand,
  requiredProducers,
  oxygenSupply,
  surplus,
  status,
  oxygenProducers,
} = useOxygenPlanner()
</script>
