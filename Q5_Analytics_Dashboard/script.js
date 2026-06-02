const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const largeList = document.querySelector("#largeList");
const itemCount = document.querySelector("#itemCount");
const itemSearch = document.querySelector("#itemSearch");
const resetItemsButton = document.querySelector("#resetItems");
const kanbanBoard = document.querySelector("#kanbanBoard");
const dragStatus = document.querySelector("#dragStatus");

let items = [];
let draggedCard = null;

function setActiveTab(tabName) {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  tabPanels.forEach((panel) => {
    const isActive = panel.dataset.panel === tabName;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
}

function createItems(total = 1000) {
  items = Array.from({ length: total }, (_, index) => ({
    id: `item-${index + 1}`,
    title: `Notification ${index + 1}: Product listing metric updated`
  }));
}

function updateItemCount(visibleCount = items.length) {
  itemCount.textContent = `${visibleCount} visible / ${items.length} total`;
}

function renderItems(filterText = "") {
  const normalizedFilter = filterText.trim().toLowerCase();
  const visibleItems = normalizedFilter
    ? items.filter((item) => item.title.toLowerCase().includes(normalizedFilter))
    : items;

  const fragment = document.createDocumentFragment();

  visibleItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.dataset.itemId = item.id;

    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Delete ${item.title}`);

    listItem.append(title, deleteButton);
    fragment.appendChild(listItem);
  });

  largeList.textContent = "";
  largeList.appendChild(fragment);
  updateItemCount(visibleItems.length);
}

function removeItem(itemId) {
  items = items.filter((item) => item.id !== itemId);
  renderItems(itemSearch.value);
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTab(button.dataset.tab);
  });
});

largeList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-action='delete']");
  if (!deleteButton) return;

  const listItem = deleteButton.closest("[data-item-id]");
  if (!listItem) return;

  removeItem(listItem.dataset.itemId);
});

itemSearch.addEventListener("input", () => {
  renderItems(itemSearch.value);
});

resetItemsButton.addEventListener("click", () => {
  itemSearch.value = "";
  createItems();
  renderItems();
});

kanbanBoard.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".task-card");
  if (!card) return;

  draggedCard = card;
  card.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", card.dataset.taskId);
});

kanbanBoard.addEventListener("dragover", (event) => {
  const taskList = event.target.closest(".task-list");
  if (!taskList || !draggedCard) return;

  event.preventDefault();
  taskList.closest(".kanban-column").classList.add("is-over");
});

kanbanBoard.addEventListener("dragleave", (event) => {
  const column = event.target.closest(".kanban-column");
  if (!column || column.contains(event.relatedTarget)) return;

  column.classList.remove("is-over");
});

kanbanBoard.addEventListener("drop", (event) => {
  const taskList = event.target.closest(".task-list");
  if (!taskList || !draggedCard) return;

  event.preventDefault();
  taskList.appendChild(draggedCard);
  taskList.closest(".kanban-column").classList.remove("is-over");
  dragStatus.textContent = `"${draggedCard.textContent}" moved to ${taskList.closest(".kanban-column").querySelector("h3").textContent}.`;
});

kanbanBoard.addEventListener("dragend", () => {
  document.querySelectorAll(".kanban-column").forEach((column) => column.classList.remove("is-over"));

  if (draggedCard) {
    draggedCard.classList.remove("is-dragging");
    draggedCard = null;
  }
});

createItems();
renderItems();
