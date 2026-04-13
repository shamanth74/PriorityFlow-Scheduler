# Priority-Based Task Scheduler

A full-stack demo project that schedules tasks using a custom Min Heap and executes them based on:

1. Earlier `executeAt` first
2. If same `executeAt`, higher `priority` first

The project includes:
- Node.js + Express backend
- Custom heap implementation (no heap libraries)
- React (Vite) frontend for live task management
- Unit tests for core scheduling logic

## Why this project is interview-ready

- Demonstrates data structures (`MinHeap`) and algorithmic ordering logic
- Shows clean backend architecture (routes/controllers/core scheduler)
- Includes API-driven frontend with live updates
- Has basic validation, execution logs, and test coverage
- Easy local demo flow with a single command

## Tech Stack

- Backend: Node.js, Express
- Frontend: React, Vite, Axios
- Testing: Node built-in test runner (`node:test`)

## Folder Structure

`heap.js` - custom Min Heap  
`task.js` - Task model  
`scheduler.js` - scheduler core loop and task execution  
`controllers/` - request handlers  
`routes/` - API route definitions  
`server.js` - Express server entry point  
`frontend/` - React UI  
`tests/` - unit tests

## Run Locally

Install dependencies:

```bash
npm install
cd frontend && npm install
```

Run backend + frontend together:

```bash
npm run dev:all
```

Or separately:

```bash
# backend
npm start

# frontend (new terminal)
cd frontend
npm run dev
```

## API Endpoints

- `POST /tasks`
  - body: `{ "name": "Task A", "priority": 5, "delayInSeconds": 10 }`
- `GET /tasks` -> pending tasks
- `GET /executed` -> executed tasks
- `GET /logs` -> execution logs (`taskName`, `timestamp`)
- `GET /health` -> service health check

## Run Tests

```bash
npm test
```

## Demo Notes

- Add multiple tasks with the same `delayInSeconds` to demonstrate tie-breaking by priority.
- Watch execution order in:
  - backend console (`[EXECUTE #N] ...`)
  - frontend `Executed Tasks`
  - frontend `Execution Logs`
