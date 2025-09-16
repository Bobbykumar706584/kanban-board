// storage.js
export const Storage = {
    getTasks() {
        const tasks = localStorage.getItem('kanban-tasks');
        return tasks ? JSON.parse(tasks) : [];
    },

    saveTasks(tasks) {
        localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
    }
};
