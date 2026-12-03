# TypeTasks

TypeTasks provides a small TypeScript logic layer for modeling tasks and applying typed task operations. This Part 1 scope covers data and logic only; the existing browser assets are unchanged.

## Features

- `TaskStatus` restricts task states to `todo`, `in-progress`, and `done`.
- `Task` defines a task with a numeric id, title, and status.
- `addTask`, `completeTask`, and `filterByStatus` provide the requested immutable task operations.
- `advanceTask` moves a task from `todo` to `in-progress` to `done`; completed tasks remain done.
- `deleteTask` removes a task by id.
- Compile-time examples verify that incomplete tasks, string ids, and unsupported statuses are rejected.

## Technologies

- TypeScript
- Node.js and npm for dependency installation and scripts

## Installation and running

Install the TypeScript development dependency:

```sh
npm install
```

This part is a logic module rather than a runnable application. Import the operations from `model.ts` into a TypeScript consumer. Run the project's type-check/test script to verify the module and its compile-time examples:

```sh
npm test
```

To run the type check directly:

```sh
npm run typecheck
```

## Project structure

```text
typetasks/
├── model.ts              # Task types and typed operations
├── model.type-tests.ts   # Compile-time positive/negative type checks
├── tsconfig.json         # Strict TypeScript compiler settings
├── package.json          # Dependencies and npm scripts
└── README.md
```

The existing `app.ts`, `app.js`, `index.html`, and `style.css` are outside this typed-logic assignment and are not changed here.

## Testing

`npm test` runs `tsc --noEmit` in strict mode. The `@ts-expect-error` examples in `model.type-tests.ts` make the check fail if TypeScript ever stops rejecting a missing `status`, a string `id`, or `"finished"` as a filter status. No invalid examples are left as unannotated type errors.
