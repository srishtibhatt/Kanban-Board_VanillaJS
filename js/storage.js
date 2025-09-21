const STORAGE_KEY = "kanbanTasks";

export function loadTasks() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function generateId() {
  return Date.now().toString() + Math.random().toString(16).slice(2);
}
