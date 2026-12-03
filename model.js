let nextId = 1;
// 3. Operation: Add Task
export function addTask(tasks, title) {
    while (tasks.some((task) => task.id === nextId)) {
        nextId++;
    }
    const newTask = {
        id: nextId++,
        title,
        status: "todo",
    };
    return [...tasks, newTask];
}
// 4. Operation: Complete Task
export function completeTask(tasks, id) {
    return tasks.map((t) => (t.id === id ? { ...t, status: "done" } : t));
}
// 5. Operation: Filter by Status
export function filterByStatus(tasks, status) {
    return tasks.filter((t) => t.status === status);
}
// 6. Custom Operation: Delete Task
export function deleteTask(tasks, id) {
    return tasks.filter((t) => t.id !== id);
}
// 7. Custom Operation: Advance Task state (todo -> in-progress -> done)
export function advanceTask(tasks, id) {
    return tasks.map((t) => {
        if (t.id !== id)
            return t;
        if (t.status === "todo")
            return { ...t, status: "in-progress" };
        if (t.status === "in-progress")
            return { ...t, status: "done" };
        return t;
    });
}
