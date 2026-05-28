const form = document.querySelector("#todoForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#todoList");
const emptyState = document.querySelector("#emptyState");
const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");

let tasks = [];

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `todo-item${task.completed ? " completed" : ""}`;
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as completed`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEditing(item, task));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(editButton, deleteButton);
    item.append(checkbox, text, actions);
    list.appendChild(item);
  });

  updateStats();
}

function updateStats() {
  const completed = tasks.filter((task) => task.completed).length;
  totalCount.textContent = `${tasks.length} total`;
  completedCount.textContent = `${completed} completed`;
  emptyState.classList.toggle("visible", tasks.length === 0);
}

function addTask(text) {
  tasks.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false
  });
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => (
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

function startEditing(item, task) {
  const textElement = item.querySelector(".task-text");
  const actions = item.querySelector(".task-actions");
  const editInput = document.createElement("input");

  editInput.className = "edit-input";
  editInput.value = task.text;
  editInput.setAttribute("aria-label", "Edit task");
  textElement.replaceWith(editInput);

  actions.innerHTML = "";

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.textContent = "Save";
  saveButton.addEventListener("click", () => saveEdit(task.id, editInput.value));

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.textContent = "Cancel";
  cancelButton.addEventListener("click", renderTasks);

  actions.append(saveButton, cancelButton);
  editInput.focus();
  editInput.select();
  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveEdit(task.id, editInput.value);
    if (event.key === "Escape") renderTasks();
  });
}

function saveEdit(id, value) {
  const text = value.trim();
  if (!text) return;

  tasks = tasks.map((task) => (
    task.id === id ? { ...task, text } : task
  ));
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addTask(text);
  input.value = "";
  input.focus();
});

renderTasks();
