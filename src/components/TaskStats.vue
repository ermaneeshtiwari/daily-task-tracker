<script setup lang="ts">
defineProps<{
  total: number
  completed: number
  active: number
}>()
</script>

<template>
  <section class="stats">
    <p>Total tasks: {{ total }}</p>
    <p>Completed tasks: {{ completed }}</p>
    <p>Active tasks: {{ active }}</p>
  </section>
</template>

<style scoped>
.stats {
  display: flex;
  gap: 16px;
  margin: 16px 0;
}
</style>