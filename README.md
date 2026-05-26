# Daily Task Tracker

A Vue 3 task tracker app built as a learning project using the Composition API and TypeScript.

## Features

- Add new tasks
- Edit existing tasks
- Cancel edit mode
- Delete tasks
- Mark tasks as complete or active
- Clear completed tasks
- Filter tasks by All, Active, and Completed
- Search tasks by name or description
- Show total, active, and completed task counts
- Save tasks in `localStorage`
- Load saved tasks after page refresh

## Tech Stack

- Vue 3
- Composition API
- TypeScript
- Vite
- CSS
- LocalStorage

## Vue Concepts Practiced

- `ref`
- `computed`
- `watch`
- `v-model`
- `v-if`
- `v-else-if`
- `v-else`
- `v-for`
- props
- emits
- dynamic classes
- component splitting
- typed events
- shared TypeScript types

## Components

```txt
src/
  components/
    TaskFilter.vue
    TaskForm.vue
    TaskItem.vue
    TaskList.vue
    TaskSearch.vue
    TaskStats.vue
  types/
    task.ts
  App.vue
  main.ts
```

## Project Setup

Install dependencies:

```sh
npm install
```

Run development server:

```sh
npm run dev
```

Run TypeScript check:

```sh
npm run type-check
```

Build for production:

```sh
npm run build
```

## Current Status

The app is functional and includes task CRUD, filters, search, stats, edit mode, and localStorage persistence.
