
import { saveTasks } from "./storage.js";

const priorityOrder = { High: 1, Medium: 2, Low: 3 };

function makeTaskHTML(task) {
  return `
        <strong>${task.title}</strong><br>
        ${task.description}<br>
        <em>${task.priority} Priority</em>
        <button class="delete-btn">✕</button>
      `;
}

export function render(tasks) {
  ["todo", "in-progress", "done"].forEach(status => {
    const list = document.getElementById(status);
    if (!list) return;

    const filtered = tasks
      .filter(t => t.status === status)
      .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    const existing = new Map();
    Array.from(list.children).forEach(child => {
      const id = child.dataset && child.dataset.id;
      if (id) existing.set(id, child);
    });

    const orderedEls = [];

    filtered.forEach(task => {
      let el = existing.get(task.id);
      const html = makeTaskHTML(task).trim();

      if (el) {
        const cls = `task ${task.priority.toLowerCase()}`;
        if (el.className !== cls) el.className = cls;
        el.setAttribute("draggable", "true");
        if ((el.innerHTML || "").trim() !== html) el.innerHTML = html;
        existing.delete(task.id);
      } else {
        el = document.createElement("div");
        el.className = `task ${task.priority.toLowerCase()}`;
        el.setAttribute("draggable", "true");
        el.dataset.id = task.id;
        el.innerHTML = html;
      }

      orderedEls.push(el);
    });

    for (let i = 0; i < orderedEls.length; i++) {
      const child = list.children[i];
      const desired = orderedEls[i];
      if (child !== desired) {
        list.insertBefore(desired, child || null);
      }
    }

    existing.forEach(node => node.remove());

    if (!list._deleteHandlerAttached) {
      list.onclick = e => {
        const target = e.target;
        if (target && target.classList && target.classList.contains("delete-btn")) {
          const taskEl = target.closest(".task");
          if (!taskEl) return;
          const id = taskEl.dataset.id;
          const idx = tasks.findIndex(t => t.id === id);
          if (idx > -1) {
            tasks.splice(idx, 1);
            saveTasks(tasks);
            render(tasks);
          }
        }
      };
      list._deleteHandlerAttached = true;
    }
  });
}
