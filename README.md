# Assignment 1: Server-Side Programming Fundamentals with Node.js

## Student information

- **Full name:** Yeskuatov Dauren
- **Group:** SE-2535
- **Last digit:** 0
- **Variant:** 0 — Tasks resource at `/api/tasks`

## Requirements

Node.js 22 or newer. The project uses only Node.js built-in modules and has no external dependencies.

## Install and run

```bash
npm install
npm start
```

For automatic restart while developing:

```bash
npm run dev
```

The server listens on port `3000` by default. Set `PORT` to use another port.

## Task fields

| Field | Rule |
| --- | --- |
| `title` | Required string with 1–100 characters |
| `description` | Optional string |
| `status` | Required: `todo`, `in-progress`, or `done` |
| `dueDate` | Required valid date in `YYYY-MM-DD` format |

The API creates `id`, `createdAt`, and `updatedAt` on the server. Client values for those fields, as well as any unlisted fields, are ignored.

## Endpoints

Base URL: `http://localhost:3000`

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Assignment and endpoint information |
| GET | `/api/tasks` | List all tasks; optionally filter by status |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Replace a task; all required fields must be sent |
| PATCH | `/api/tasks/:id` | Update only sent fields |
| DELETE | `/api/tasks/:id` | Delete a task (204 response) |

### curl examples

Get assignment information:

```bash
curl http://localhost:3000/
```

List tasks or filter by status (filter is case-insensitive):

```bash
curl http://localhost:3000/api/tasks
curl "http://localhost:3000/api/tasks?status=TODO"
```

Create a task:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare report","description":"Write the summary","status":"todo","dueDate":"2026-12-31"}'
```

Get, replace, patch, or delete a task (replace `TASK_ID` with an id from the list):

```bash
curl http://localhost:3000/api/tasks/TASK_ID
curl -X PUT http://localhost:3000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare final report","status":"in-progress","dueDate":"2027-01-05"}'
curl -X PATCH http://localhost:3000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'
curl -X DELETE http://localhost:3000/api/tasks/TASK_ID
```

The collection at [`postman/assignment1.postman_collection.json`](postman/assignment1.postman_collection.json) contains seven endpoint requests and four error cases.

## Response format

Single records use `{ "data": { ... } }`; lists use `{ "count": N, "data": [ ... ] }`. Errors use `{ "error": { "status": 400, "message": "..." } }`. Validation errors include a `details` array with every field error.

## AI usage statement

AI (ChatGPT Codex) was used to help scaffold the project files and implementation. The student should review and understand the code before submission.
