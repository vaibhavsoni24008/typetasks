import { addTask, advanceTask, deleteTask, filterByStatus } from "./model.js";
// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("typetasks") || "[]");
let currentFilter = "all";
// DOM elements
const titleInput = document.getElementById("title");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filterChips = document.getElementById("filter-chips");
// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("typetasks", JSON.stringify(tasks));
}
// Add a new task
function handleAddTask() {
    const title = titleInput.value.trim();
    if (!title) {
        titleInput.focus();
        return;
    }
    tasks = addTask(tasks, title);
    titleInput.value = "";
    saveTasks();
    render();
}
// Add button click
addBtn.addEventListener("click", handleAddTask);
// Enter key support
titleInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleAddTask();
    }
});
// Filter tasks
filterChips.addEventListener("click", (e) => {
    const target = e.target;
    const chip = target.closest(".chip");
    if (!chip)
        return;
    const selectedFilter = chip.getAttribute("data-filter");
    if (!selectedFilter)
        return;
    currentFilter = selectedFilter;
    Array.from(filterChips.children).forEach((element) => {
        element.classList.remove("active");
    });
    chip.classList.add("active");
    render();
});
// Render tasks on screen
function render() {
    taskList.innerHTML = "";
    const displayedTasks = currentFilter === "all"
        ? tasks
        : filterByStatus(tasks, currentFilter);
    // Show message when no tasks match
    if (displayedTasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "task-item";
        emptyMessage.textContent =
            tasks.length === 0
                ? "No tasks yet. Add your first task!"
                : "No tasks found in this category.";
        taskList.appendChild(emptyMessage);
        return;
    }
    displayedTasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task-item";
        // Task information
        const infoDiv = document.createElement("div");
        infoDiv.className = "task-info";
        const badge = document.createElement("span");
        badge.className = `badge ${task.status}`;
        badge.textContent = task.status;
        const titleSpan = document.createElement("span");
        titleSpan.textContent = task.title;
        infoDiv.appendChild(badge);
        infoDiv.appendChild(titleSpan);
        // Action buttons
        const actionsDiv = document.createElement("div");
        actionsDiv.className = "actions";
        // Advance button
        if (task.status !== "done") {
            const advanceBtn = document.createElement("button");
            advanceBtn.className = "btn-action";
            advanceBtn.textContent = "Advance →";
            advanceBtn.addEventListener("click", () => {
                tasks = advanceTask(tasks, task.id);
                saveTasks();
                render();
            });
            actionsDiv.appendChild(advanceBtn);
        }
        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-action";
        deleteBtn.textContent = "✕";
        deleteBtn.setAttribute("aria-label", `Delete ${task.title}`);
        deleteBtn.addEventListener("click", () => {
            tasks = deleteTask(tasks, task.id);
            saveTasks();
            render();
        });
        actionsDiv.appendChild(deleteBtn);
        li.appendChild(infoDiv);
        li.appendChild(actionsDiv);
        taskList.appendChild(li);
    });
}
// Initial render
render();
