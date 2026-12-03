import { addTask, advanceTask, deleteTask, filterByStatus } from "./model.js";
const STORAGE_KEY = "typetasks";
const titleInput = document.getElementById("title");
const addForm = document.getElementById("add-form");
const taskList = document.getElementById("task-list");
const filterControls = document.getElementById("filter-controls");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");
function isTaskStatus(value) {
    return value === "todo" || value === "in-progress" || value === "done";
}
function isTask(value) {
    if (typeof value !== "object" || value === null)
        return false;
    if (!("id" in value) || !("title" in value) || !("status" in value))
        return false;
    return (typeof value.id === "number" &&
        typeof value.title === "string" &&
        isTaskStatus(value.status));
}
function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks === null)
        return [];
    const parsed = JSON.parse(savedTasks);
    if (!Array.isArray(parsed) || !parsed.every(isTask)) {
        throw new Error("Saved tasks are invalid. Clear this site's stored data to continue.");
    }
    return parsed;
}
let tasks = loadTasks();
let currentFilter = "all";
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function render() {
    const visibleTasks = currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);
    taskList.replaceChildren();
    taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
    emptyState.hidden = visibleTasks.length > 0;
    visibleTasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = "task-card";
        const taskDetails = document.createElement("div");
        taskDetails.className = "task-details";
        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;
        const status = document.createElement("span");
        status.className = `status-pill status-${task.status}`;
        status.textContent = task.status === "in-progress" ? "In progress" : task.status;
        taskDetails.append(title, status);
        const actions = document.createElement("div");
        actions.className = "task-actions";
        if (task.status !== "done") {
            const advanceButton = document.createElement("button");
            advanceButton.className = "advance-button";
            advanceButton.type = "button";
            advanceButton.textContent = task.status === "todo" ? "Start" : "Complete";
            advanceButton.setAttribute("aria-label", `${task.status === "todo" ? "Start" : "Complete"} ${task.title}`);
            advanceButton.addEventListener("click", () => {
                tasks = advanceTask(tasks, task.id);
                saveTasks();
                render();
            });
            actions.append(advanceButton);
        }
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "Remove";
        deleteButton.setAttribute("aria-label", `Remove ${task.title}`);
        deleteButton.addEventListener("click", () => {
            tasks = deleteTask(tasks, task.id);
            saveTasks();
            render();
        });
        actions.append(deleteButton);
        item.append(taskDetails, actions);
        taskList.append(item);
    });
}
addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title.length === 0) {
        titleInput.focus();
        return;
    }
    tasks = addTask(tasks, title);
    titleInput.value = "";
    saveTasks();
    render();
    titleInput.focus();
});
function isTaskFilter(value) {
    return value === "all" || isTaskStatus(value);
}
filterControls.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element))
        return;
    const button = target.closest("[data-filter]");
    const selectedFilter = button?.dataset.filter ?? null;
    if (button === null || !isTaskFilter(selectedFilter))
        return;
    currentFilter = selectedFilter;
    filterControls.querySelectorAll("[data-filter]").forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
    });
    render();
});
render();
