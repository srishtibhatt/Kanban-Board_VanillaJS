// main.js
import { loadTasks, saveTasks, generateId } from "./storage.js";
import { render } from "./render.js";
import { enableDragDrop } from "./dragdrop.js";

let tasks = loadTasks();
render(tasks);
enableDragDrop(tasks);

document.getElementById("taskForm").addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const priority = document.getElementById("priority").value;

  if (!title || !description) return;

  tasks.push({
    id: generateId(),
    title,
    description,
    priority,
    status: "todo"
  });

  saveTasks(tasks);
  render(tasks);
  enableDragDrop(tasks);

  e.target.reset();
});
