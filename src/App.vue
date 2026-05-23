<template>
  <div class="page-shell">
    <header>
      <h1>ONI Calculator</h1>
      <p>First slice: how many Alveo Vera plants are required to support a normal Duplicant.</p>
    </header>

    <OxygenPlannerView />
  </div>
</template>

<script setup lang="ts">
import OxygenPlannerView from './views/OxygenPlannerView.vue'
</script>
