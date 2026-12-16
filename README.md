# Job Tracker (MERN)

A full-stack web app for tracking job applications through a hiring pipeline: **Wishlist → Applied → Interview → Offer → Rejected**.

Job seekers often juggle dozens of applications across emails, spreadsheets and bookmarks. Job Tracker keeps every application, its status, the job link and your notes in one place, with search, filtering and live status counts.

**Demo:** _add your demo video / GitHub link here_

## Screenshots

| Dashboard | Validation errors |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Validation](docs/screenshots/validation.png) |

| MongoDB Atlas data | API tests passing |
|---|---|
| ![Atlas](docs/screenshots/atlas.png) | ![Tests](docs/screenshots/tests.png) |

## Features

- Add, edit and delete job applications (company, role, status, date, job link, notes)
- Status pipeline with a live count per status; click a status tile to filter the list
- Search by company or role (debounced, case-insensitive)
- Server-side validation (required fields, allowed statuses, URL format, length limits) with clear error messages shown next to the form
- Centralised API error handling (400 validation and bad IDs, 404 not found, 500 server errors)
- Loading, empty and error states in the UI
- Responsive layout with light and dark mode support
- Automated API tests (Jest, Supertest, in-memory MongoDB)

## Tech stack

| Layer | Technology |
|---|---|
| Database | MongoDB (Atlas or local) with Mongoose |
| Backend | Node.js, Express.js |
| Frontend | React 18, Vite |
| Testing | Jest, Supertest, mongodb-memory-server |
| Tooling | nodemon, dotenv, VS Code, Code0 extension |

## Architecture

```
job-tracker/
├── server/
│   ├── src/
│   │   ├── config/db.js                      # MongoDB connection
│   │   ├── models/Application.js             # Mongoose schema + validation
│   │   ├── controllers/applicationController.js
│   │   ├── routes/applicationRoutes.js
│   │   ├── middleware/errorHandler.js        # 404 + central error handler
│   │   ├── app.js                            # Express app (importable by tests)
│   │   └── server.js                         # connects to DB, starts listening
│   └── tests/applications.test.js
└── client/
    └── src/
        ├── components/ApplicationForm.jsx
        ├── api.js                            # all fetch calls in one place
        ├── App.jsx                           # state, filters, list
        └── styles.css
```

**Request flow:** React component → `api.js` → Express route → controller → Mongoose model → MongoDB. Any error is passed with `next(err)` to `errorHandler`, which returns a consistent JSON response.

**Design decisions**
- `app.js` and `server.js` are separate so tests can import the app without opening a port or a database connection.
- Validation lives in the Mongoose schema (single source of truth), and `runValidators: true` makes updates obey the same rules.
- User search text is escaped before it is used in a regular expression, to prevent regex injection.
- Vite proxies `/api` to the backend in development, so the client needs no hard-coded API URL and there are no CORS issues.

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/health` | Health check | 200 |
| GET | `/applications?status=&search=` | List applications (optional filters) | 200 |
| GET | `/applications/stats` | Count of applications per status | 200 |
| POST | `/applications` | Create an application | 201 |
| PUT | `/applications/:id` | Update an application | 200 |
| DELETE | `/applications/:id` | Delete an application | 204 |

**Application fields**

| Field | Type | Rules |
|---|---|---|
| `company` | String | required, max 100 characters |
| `role` | String | required, max 100 characters |
| `status` | String | one of Wishlist, Applied, Interview, Offer, Rejected (default Wishlist) |
| `link` | String | optional, must start with `http://` or `https://` |
| `appliedDate` | Date | defaults to now |
| `notes` | String | optional, max 1000 characters |

**Example error response (400)**
```json
{
  "message": "Validation failed",
  "errors": ["Role is required"]
}
```

## Setup and installation

**Prerequisites**
- Node.js 18 or newer
- A MongoDB database: either a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster or a local MongoDB installation

**1. Clone the repository**
```bash
git clone <your-repo-url>
cd job-tracker
```

**2. Configure and install the backend**
```bash
cd server
npm install
cp .env.example .env        # Windows (cmd): copy .env.example .env
```
Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/job-tracker
```
For a local database use `MONGO_URI=mongodb://127.0.0.1:27017/job-tracker`.
If you use Atlas, add your IP address under **Network Access** so the connection is allowed.

**3. Install the frontend**
```bash
cd ../client
npm install
```

## Running the application

Run the backend and the frontend in two separate terminals.

```bash
# Terminal 1 - API on http://localhost:5000
cd server
npm run dev

# Terminal 2 - React app on http://localhost:5173
cd client
npm run dev
```

Open **http://localhost:5173**. The backend terminal should print `MongoDB connected`.

## Testing

```bash
cd server
npm test
```

The API tests use an in-memory MongoDB (`mongodb-memory-server`), so they never touch your real database. They cover:

- creating an application
- rejecting missing required fields
- rejecting an invalid status and a malformed link
- filtering by status and searching by text
- updating and deleting (including 404 on a second delete)
- returning 400 for a malformed ID
- stats per status

**Manual testing performed in the browser**
- Add, edit and delete an application
- Search and status-tile filtering
- Validation messages for an empty company and an invalid link
- Empty state, and the error state when the backend is stopped
- Records verified in MongoDB Atlas

## Known limitations

- No authentication: all data is shared, and there are no per-user accounts (a natural next step is JWT auth with per-user data)
- No pagination on the list endpoint, so a very large list will load all at once
- Empty `link` and `notes` values are stored as empty strings
- No frontend automated tests (only API tests and manual UI testing)
- Dev dependencies report `npm audit` warnings; they affect tooling only, not the running app

## AI development experience (Code0)

I used the **Code0 VS Code extension** during development to _[describe in one or two sentences how you used it overall, for example: understanding the codebase, writing code, debugging and testing]_.

My workflow was: give Code0 a specific task, read what it produced, test it myself (tests, browser, database), and fix or reject anything that was wrong. I did not accept generated code that I could not explain.

> Fill in 3-5 tasks below using only what you actually did. Include real mistakes or corrections; honest notes are more valuable than a perfect story.

### 1. _[Task name, e.g. Understanding the codebase]_
- **Prompt:** _what you asked Code0_
- **How it helped:** _what it produced_
- **What I verified independently:** _files you read, commands you ran, behaviour you checked_
- **What I changed or rejected:** _anything you fixed or disagreed with_
- **Outcome:** _final result_

### 2. _[Task name, e.g. Removing empty strings before saving]_
- **Prompt:**
- **How it helped:**
- **What I verified independently:**
- **What I changed or rejected:**
- **Outcome:**

### 3. _[Task name, e.g. Adding pagination]_
- **Prompt:**
- **How it helped:**
- **What I verified independently:**
- **What I changed or rejected:**
- **Outcome:**

### 4. _[Task name, e.g. Refactoring controllers with an async wrapper]_
- **Prompt:**
- **How it helped:**
- **What I verified independently:**
- **What I changed or rejected:**
- **Outcome:**

### Reflection
_[Two or three sentences: where Code0 saved time, where it was wrong or needed correction, and what you learned.]_

## Possible improvements

- JWT authentication with per-user applications
- Pagination and sorting options
- Reminders and follow-up dates
- Frontend tests (React Testing Library)
- Deployment (Render or Railway for the API, Vercel or Netlify for the client)

## Author

Jai Ganesh Manda · jaiganeshmanda@gmail.com