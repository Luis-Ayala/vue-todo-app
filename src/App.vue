<script setup lang="ts">
import TaskComponent from "@/components/TaskComponent.vue";
import {computed, ref} from "vue";
import {useTaskStore} from "@/stores/TaskStore.ts";
import type {ITask} from "@/types/ITask.ts";

const taskStore = useTaskStore();
const text = ref<string>("");
const currentFilter = ref<string>("All");

const filteredTasks = computed(
    () => {
      if(currentFilter.value === "Todo") return taskStore.todoTasks;
      if(currentFilter.value === "Done") return taskStore.doneTasks;
      return taskStore.allTasks;
    });

const setFilter = (filter: string) => {
  currentFilter.value = filter;
}

const addTask = () => {
  if (text.value.trim() !== "") {
    taskStore.addTask({
      id: crypto.randomUUID(),
      description: text.value,
      status: false,
      createdDate: new Date().toUTCString()
    });
    text.value = "";
  }
}
</script>

<template>
  <div class="main-wrapper">
    <div class="grid-container">
      <h1 class="title">Tasks App</h1>

      <form @submit.prevent="addTask" class="grid-section">
        <div class="input-group">
          <label for="task">New Task</label>
          <div class="input-row">
            <input type="text" id="task" placeholder="Type a task..." v-model="text" required>
            <button type="submit" class="btn primary-btn">Add</button>
          </div>
        </div>
      </form>

      <div class="grid-section card">Tasks completed: {{taskStore.completedTasks}}/{{taskStore.totalTasks}}</div>

      <div class="grid-section align-right">
        <div class="input-row">
          <button type="button" class="btn filter-btn" @click.prevent="setFilter('All')">All</button>
          <button type="button" class="btn filter-btn" @click.prevent="setFilter('Todo')">Todo</button>
          <button type="button" class="btn filter-btn" @click.prevent="setFilter('Done')">Done</button>
        </div>
      </div>

      <div class="tasks-list">
        <TaskComponent
            v-for="task in filteredTasks"
            :key="task.id"
            :task="task"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 1. Quitamos position: fixed y usamos un centrado más flexible */
.main-wrapper {
  display: flex;
  justify-content: center;
  /* Centra verticalmente si el contenido es pequeño,
     pero permite crecer hacia abajo si es grande */
  align-items: flex-start;
  min-height: 100vh;
  width: 100%;
  background-color: #121212;
  color: white;
  padding: 60px 0; /* Espacio arriba y abajo para que no pegue al borde */
  box-sizing: border-box;
  overflow-y: auto; /* Permite scroll vertical */
}

.title {
  font-size: 2rem;
  font-weight: bold;
  margin: 0;
  text-align: left;
}

/* Contenedor de la lista de tareas */
.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 15px; /* Espacio entre cada TaskComponent */
  width: 100%;            /* Ocupa todo el ancho del grid */
}

.align-right .input-row {
  justify-content: flex-end;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-row {
  display: flex;
  gap: 10px;
}
</style>