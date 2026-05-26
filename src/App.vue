<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import TaskForm from './components/TaskForm.vue';
import TaskList from './components/TaskList.vue';
import TaskFilter from './components/TaskFilter.vue';
import TaskSearch from './components/TaskSearch.vue';
import TaskStats from './components/TaskStats.vue'
import type { Filter, Task, NewTask } from './types/task'

const STORAGE_KEY = 'daily-task-tracker-tasks'
const savedTasks = localStorage.getItem(STORAGE_KEY)

const tasks = ref<Task[]>(savedTasks ? JSON.parse(savedTasks) : [])

const editingTaskId = ref<number | null>(null)
const currentFilter = ref<Filter>('all')

const searchText = ref('')

const editingTask = computed(() => {
  return tasks.value.find((task) => task.id === editingTaskId.value) || null
})

// Save tasks to localStorage whenever tasks change
watch(
  tasks,
  (newTasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
  },
  { deep: true }
)

const filteredTasks = computed(() => {
  let result = tasks.value

  if (currentFilter.value === 'active') {
    result = result.filter((task) => !task.completed)
  }

  if (currentFilter.value === 'completed') {
    result = result.filter((task) => task.completed)
  }

  if (searchText.value.trim()) {
    const search = searchText.value.trim().toLowerCase()

    result = result.filter((task) => {
      return (
        task.name.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search)
      )
    })
  }

  return result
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

  if (editingTaskId.value === id) {
    editingTaskId.value = null
  }
}

const completedCount = computed(() => {
  return tasks.value.filter((task) => task.completed).length
})

const activeCount = computed(() => {
  return tasks.value.filter((task) => !task.completed).length
})

const clearCompletedTasks = () => {
  const editingTaskWasCompleted = tasks.value.some(
    (task) => task.id === editingTaskId.value && task.completed
  )

  tasks.value = tasks.value.filter((task) => !task.completed)

  if (editingTaskWasCompleted) {
    editingTaskId.value = null
  }
}

const handleChangeFilter = (filter: Filter) => {
  currentFilter.value = filter
}

const handleEditTask = (id: number) => {
  editingTaskId.value = id
}

const handleCancelEdit = () => {
  editingTaskId.value = null
}

const handleUpdateSearch = (value: string) => {
  searchText.value = value
}

const handleUpdateTask = (updatedTask: NewTask) => {
  if (!editingTaskId.value) {
    return
  }

  const task = tasks.value.find((task) => task.id === editingTaskId.value)

  if (task) {
    task.name = updatedTask.name
    task.description = updatedTask.description
    task.quantity = updatedTask.quantity
  }

  editingTaskId.value = null
}
</script>
<template>
  <main class="app">
    <h1>Task Tracker</h1>
    <TaskForm
      :editing-task="editingTask"
      @add-task="handleAddTask"
      @update-task="handleUpdateTask"
      @cancel-edit="handleCancelEdit"
    />
    <TaskStats
      :total="tasks.length"
      :completed="completedCount"
      :active="activeCount"
    />

    <button :disabled="completedCount === 0" @click="clearCompletedTasks">
      Clear completed
    </button>
    <TaskSearch :search-text="searchText" @update-search="handleUpdateSearch" />
    <TaskFilter :current-filter="currentFilter" @change-filter="handleChangeFilter" />

    <TaskList
      :tasks="filteredTasks"
      :current-filter="currentFilter"
      :search-text="searchText"
      @delete-task="handleDeleteTask"
      @toggle-task="handleToggleTask"
      @edit-task="handleEditTask"
    />
  </main>
</template>
<style scoped>
.app {
  max-width: 700px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
