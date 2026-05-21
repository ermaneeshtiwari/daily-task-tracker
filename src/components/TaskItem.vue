<script setup lang="ts">
import type { Task } from '../types/task'

defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  deleteTask: [id: number]
  toggleTask: [id: number]
  editTask: [id: number]
}>()
</script>

<template>
  <li class="task-item">
    <span :class="{ completed: task.completed }">
      {{ task.name }} - {{ task.description }} - Qty: {{ task.quantity }}
    </span>
    <input type="checkbox" :checked="task.completed" @change="emit('toggleTask', task.id)" />

    <button @click="emit('deleteTask', task.id)">Delete</button>
    <button @click="emit('editTask', task.id)">Edit</button>
  </li>
</template>
<style scoped>
  .task-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px;
    border: 1px solid #ddd;
  }

  .completed {
    text-decoration: line-through;
    color: gray;
  }

  button {
    padding: 6px 10px;
    cursor: pointer;
  }
</style>