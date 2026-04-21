import {defineStore} from "pinia";
import type {ITask} from "@/types/ITask.ts";
import {computed, ref} from "vue";

export const useTaskStore = defineStore(
    'taskStore',
    () => {
        const tasks = ref<ITask[]>([]);
        const addTask = (task: ITask) => tasks.value.push(task);
        const removeTask = (taskId: string) => tasks.value = tasks.value.filter(t => taskId !== t.id);
        const totalTasks = computed(() => tasks.value.length);
        const completedTasks = computed(() => tasks.value.filter(t => t.status).length);
        const todoTasks = computed(() => tasks.value.filter(t => !t.status));
        const allTasks = computed(() => tasks.value);
        const doneTasks = computed(() => tasks.value.filter(t => t.status));

        return {tasks, addTask, removeTask, totalTasks, completedTasks, todoTasks, allTasks, doneTasks};
    });