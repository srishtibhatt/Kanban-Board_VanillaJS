import { saveTasks } from "./storage.js";
import { render } from "./render.js";

let lastDraggedId = null;

export function enableDragDrop(tasks) {
  document.querySelectorAll(".task").forEach(taskEl => {
    taskEl.setAttribute("draggable", "true");
    taskEl.ondragstart = e => {
      if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", taskEl.dataset.id);
      lastDraggedId = taskEl.dataset.id;
    };
    taskEl.ondragend = () => {
      lastDraggedId = null;
    };
  });

  document.querySelectorAll(".column").forEach(column => {
    const list = column.querySelector(".task-list");

    const onDragOver = e => {
      e.preventDefault(); 
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    };

    const onDrop = e => {
      e.preventDefault();
      let id = "";
      try {
        id = e.dataTransfer.getData("text/plain");
      } catch (err) {
        console.error("Error accessing dataTransfer:", err);
      }

      if (!id) id = lastDraggedId;
      const task = tasks.find(t => t.id === id);
      if (!task) return;

     
      task.status = column.dataset.status;

      saveTasks(tasks);
      render(tasks);
      enableDragDrop(tasks); 
    };

    if (list) {
      list.ondragover = onDragOver;
      list.ondrop = onDrop;
    }
    column.ondragover = onDragOver;
    column.ondrop = onDrop;
  });
}
