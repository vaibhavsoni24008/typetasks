import { filterByStatus, Task } from "./model.js";

const validTask: Task = {
  id: 1,
  title: "Typed task",
  status: "todo",
};

// @ts-expect-error status is required
const missingStatus: Task = { id: 2, title: "Missing status" };

// @ts-expect-error task ids must be numbers
const stringId: Task = { id: "3", title: "String id", status: "todo" };

// @ts-expect-error only TaskStatus values are accepted
filterByStatus([validTask], "finished");

void missingStatus;
void stringId;
