# Daymark

Daymark is a small, responsive task planner built with plain HTML, CSS, and TypeScript. Its browser interface uses the typed task model for adding, advancing, filtering, and removing tasks, and saves the task list in local storage.

## Features

- Add tasks and move each through `todo`, `in-progress`, and `done`.
- Filter the list by all tasks or any individual status.
- Persist tasks in the current browser.
- Responsive layout with accessible labels and controls.

## Run locally

Install the TypeScript development dependency and compile the app:

```sh
npm install
npm run build
```

Serve the repository root with any static HTTP server, then open its URL in a browser. For example, with Python:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. The browser loads the committed `app.js` module, which imports the compiled `model.js`.

Run the type check without emitting files:

```sh
npm run typecheck
```

## Project structure

```text
typetasks/
├── app.ts / app.js       # Typed UI behavior and compiled browser module
├── model.ts / model.js   # Task types, operations, and compiled module
├── index.html            # Accessible task planner markup
├── style.css             # Responsive visual styling
├── tsconfig.json         # Strict TypeScript compiler settings
└── package.json          # Build and type-check scripts
```

The app is built with TypeScript and native browser APIs; it does not use a framework or bundler.
