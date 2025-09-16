// dragdrop.js
export function initDragAndDrop(onDropCallback) {
    let draggedTaskId = null;

    document.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('task')) {
            draggedTaskId = e.target.dataset.id;
            e.dataTransfer.setData('text/plain', draggedTaskId);
        }
    });

    document.addEventListener('dragover', (e) => {
        if (e.target.classList.contains('task-list')) {
            e.preventDefault();
        }
    });

    document.addEventListener('drop', (e) => {
        if (e.target.classList.contains('task-list')) {
            e.preventDefault();
            const targetStatus = e.target.parentElement.dataset.status;
            onDropCallback(draggedTaskId, targetStatus);
        }
    });
}
