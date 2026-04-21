<script setup lang="ts">
import type { ITask } from "@/types/ITask.ts";
import { useTaskStore } from "@/stores/TaskStore.ts";

const props = defineProps<{
  task: ITask
}>();

const taskStore = useTaskStore();
</script>

<template>
  <div class="task-card card">
    <div class="task-content">
      <input type="checkbox" v-model="props.task.status" />
      <span :class="{ completed: props.task.status }">
        {{ props.task.description }}
      </span>
    </div>

    <button
        type="button"
        class="btn filter-btn delete-btn"
        @click="taskStore.removeTask(props.task.id)"
    >
      Eliminar
    </button>
  </div>
</template>

<style scoped>
.task-card {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-sizing: border-box;
  /* El color azul viene de la clase .card que definiste global o en el padre */
}

.task-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.delete-btn {
  background-color: #f8f9fa;
  color: #333;
  margin-left: 10px;
}
</style>