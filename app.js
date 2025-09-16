// app.js
import { Storage } from './storage.js';
import { DOM } from './dom.js';
import { initDragAndDrop } from './dragdrop.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('task-form');
    const titleInput = document.getElementById('task-title');
    const descInput = document.getElementById('task-desc');

    let tasks = Storage.getTasks();

    function renderTasks() {
        ['todo', 'inprogress', 'done'].forEach(status => {
            const listEl = document.getElementById(`${status}-list`);
            DOM.clearElement(listEl);
            tasks.filter(task => task.status === status)
                 .forEach(task => {
                    const taskEl = DOM.createTaskElement(task);
                    listEl.appendChild(taskEl);
                 });
        });
    }

    function addTask(title, description) {
        const newTask = {
            id: Date.now().toString(),
            title,
            description,
            status: 'todo'
        };
        tasks.push(newTask);
        Storage.saveTasks(tasks);
        renderTasks();
    }

    function updateTaskStatus(id, newStatus) {
        tasks = tasks.map(task => 
            task.id === id ? { ...task, status: newStatus } : task
        );
        Storage.saveTasks(tasks);
        renderTasks();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask(titleInput.value, descInput.value);
        titleInput.value = '';
        descInput.value = '';
    });

    initDragAndDrop(updateTaskStatus);

    // Initial rendering
    renderTasks();
});
