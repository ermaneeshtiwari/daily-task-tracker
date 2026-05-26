<script setup lang="ts">
import type { Filter } from '../types/task'

defineProps<{
    currentFilter: Filter
}>()

const emit = defineEmits<{
    changeFilter: [filter: Filter]
}>()
</script>

<template>
    <div class="filters">
        <button :class="{ active: currentFilter === 'all' }" @click="emit('changeFilter', 'all')">All</button>
        <button :class="{ active: currentFilter === 'active' }" @click="emit('changeFilter', 'active')">Active</button>
        <button :class="{ active: currentFilter === 'completed' }"
            @click="emit('changeFilter', 'completed')">Completed</button>
    </div>
</template>
<style scoped>
.filters {
    display: flex;
    gap: 8px;
    margin: 16px 0;
}

button {
    padding: 8px 12px;
    border: 1px solid #ccc;
    background: white;
    cursor: pointer;
}

.active {
    font-weight: bold;
    background-color: lightblue;
}
</style>