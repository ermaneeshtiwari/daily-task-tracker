<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Task, NewTask } from '../types/task'

const emit = defineEmits<{
  addTask: [task: NewTask]
  updateTask: [task: NewTask]
  cancelEdit: []
}>()

const props = defineProps<{
  editingTask: Task | null
}>()

const newTask = ref<NewTask>({
  name: '',
  description: '',
  quantity: 1,
})

watch(
  () => props.editingTask,
  (task) => {
    if (task) {
      newTask.value = {
        name: task.name,
        description: task.description,
        quantity: task.quantity,
      }
    } else {
      newTask.value = {
        name: '',
        description: '',
        quantity: 1,
      }
    }
  }
)

const addTask = () => {
  if (!newTask.value.name.trim()) {
    return
  }

  if (props.editingTask) {
    emit('updateTask', { ...newTask.value })
  } else {
    emit('addTask', { ...newTask.value })
  }

  newTask.value = {
    name: '',
    description: '',
    quantity: 1,
  }
}
</script>
<template>
  <div id="task-form">
    <form class="task-form" @submit.prevent="addTask">
      <h2>{{ editingTask ? 'Edit Task' : 'Add New Task' }}</h2>

      <input type="text" v-model="newTask.name" placeholder="Task name" required>
      <input type="text" v-model="newTask.description" placeholder="Description" required>
      <input type="number" v-model="newTask.quantity" min="1" required>
      <div class="form-actions">
        <button type="submit">
          {{ editingTask ? 'Update Task' : 'Add Task' }}
        </button>
        <button
          v-if="editingTask"
          type="button"
          class="cancel-button"
          @click="emit('cancelEdit')"o
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>
<style scoped>
.task-form {
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
}

.task-form input {
  padding: 10px;
  border: 1px solid #ccc;
}

.task-form button {
  padding: 10px;
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.cancel-button {
  background: white;
  border: 1px solid #ccc;
}
</style>