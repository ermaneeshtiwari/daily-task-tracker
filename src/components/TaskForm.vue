<script setup lang="ts">
import { ref } from 'vue';
import type { NewTask } from '../types/task'

const emit = defineEmits<{
  addTask: [task: NewTask]
}>()

const newTask = ref<NewTask>({
  name: '',
  description: '',
  quantity: 1
})

const addTask = () => {
  if (!newTask.value.name.trim()) {
    return
  }
  emit('addTask', { ...newTask.value })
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
      <h2>Add New Task</h2>

      <input type="text" v-model="newTask.name" placeholder="Task name" required>
      <input type="text" v-model="newTask.description" placeholder="Description" required>
      <input type="number" v-model="newTask.quantity" min="1" required>

      <button type="submit">Add Task</button>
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
</style>