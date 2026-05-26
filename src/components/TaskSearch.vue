<script setup lang="ts">
defineProps<{
  searchText: string
}>()

const emit = defineEmits<{
  updateSearch: [value: string]
}>()
</script>

<template>
  <div class="task-search">
    <input
      class="search-input"
      type="text"
      placeholder="Search tasks..."
      :value="searchText"
      @input="emit('updateSearch', ($event.target as HTMLInputElement).value)"
    />

    <button
      v-if="searchText.trim()"
      class="clear-search-button"
      type="button"
      @click="emit('updateSearch', '')"
    >
      Clear search
    </button>
  </div>
</template>

<style scoped>
.task-search {
  margin: 16px 0;
}

.search-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
}

.clear-search-button {
  margin-top: 8px;
  padding: 8px 12px;
  cursor: pointer;
}
</style>