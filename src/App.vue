<script setup lang="ts">
import { ref, computed } from 'vue'
import TaskForm from './components/TaskForm.vue';
import TaskList from './components/TaskList.vue';
import TaskFilter from './components/TaskFilter.vue';
import type { Filter, Task, NewTask } from './types/task'

const tasks = ref<Task[]>([])
const currentFilter = ref<Filter>('all')

const filteredTasks = computed(() => {
  if (currentFilter.value === 'active') {
    return tasks.value.filter((task) => !task.completed)
  }

  if (currentFilter.value === 'completed') {
    return tasks.value.filter((task) => task.completed)
  }

  return tasks.value
})

const handleAddTask = (task: NewTask) => {
  const taskWithId = {
    id: Date.now(),
    completed: false,
    ...task,
  }

  tasks.value.push(taskWithId)
}

const handleToggleTask = (id: number) => {
  const task = tasks.value.find((t) => t.id === id)
  if (task) {
    task.completed = !task.completed
  }
}

const handleDeleteTask = (id: number) => {
  tasks.value = tasks.value.filter((task) => task.id !== id)
}

const completedCount = computed(() => {
  return tasks.value.filter((task) => task.completed).length
})

const activeCount = computed(() => {
  return tasks.value.filter((task) => !task.completed).length
})
</script>
<template>
  <main class="app">
    <h1>Task Tracker</h1>

    <TaskForm @add-task="handleAddTask" />

    <section class="stats">
      <p>Total tasks: {{ tasks.length }}</p>
      <p>Completed tasks: {{ completedCount }}</p>
      <p>Active tasks: {{ activeCount }}</p>
    </section>
    <p>Current filter: {{ currentFilter }}</p>
    <TaskFilter :current-filter="currentFilter" @change-filter="currentFilter = $event" />

    <TaskList :tasks="filteredTasks" :current-filter="currentFilter" @delete-task="handleDeleteTask"
      @toggle-task="handleToggleTask" />
  </main>
</template>
<style scoped>
.app {
  max-width: 700px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
}

.stats {
  display: flex;
  gap: 16px;
  margin: 16px 0;
}
</style>
