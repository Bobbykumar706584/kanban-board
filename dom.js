// dom.js
export const DOM = {
    createTaskElement(task) {
        const el = document.createElement('div');
        el.className = 'task';
        el.draggable = true;
        el.dataset.id = task.id;
        el.innerHTML = `
            <strong>${task.title}</strong>
            <p>${task.description}</p>
        `;
        return el;
    },

    clearElement(el) {
        while (el.firstChild) {
            el.removeChild(el.firstChild);
        }
    }
};
