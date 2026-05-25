<script setup lang="ts">
import TaskItem from './TaskItem.vue'
import type { Filter, Task } from '../types/task'

defineProps<{
  tasks: Task[]
  currentFilter: Filter
  searchText: string
}>()

const emit = defineEmits<{
  deleteTask: [id: number]
  toggleTask: [id: number]
  editTask: [id: number]
}>()
</script>

<template>
  <p v-if="tasks.length === 0" class="empty-message">
    <span v-if="searchText.trim()">No matching tasks found.</span>
    <span v-else-if="currentFilter === 'all'">No tasks yet.</span>
    <span v-else-if="currentFilter === 'active'">No active tasks.</span>
    <span v-else>No completed tasks.</span>
  </p>
  <ul v-else class="task-list">
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @delete-task="emit('deleteTask', $event)"
      @toggle-task="emit('toggleTask', $event)"
      @edit-task="emit('editTask', $event)"
    />
  </ul>
</template>
<style scoped>
.task-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 10px;
}

.empty-message {
  color: #666;
  margin-top: 20px;
}
</style>