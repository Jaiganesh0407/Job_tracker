
# Job Tracker – MERN Stack

A full-stack web application built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** to help job seekers organize, track, and manage their job applications through a structured hiring pipeline.

**Wishlist → Applied → Interview → Offer → Rejected**

Job Tracker provides a centralized dashboard to manage company details, job roles, application statuses, dates, job links, and personal notes.

**GitHub Repository:** https://github.com/Jaiganesh0407/Job_tracker

---

## Features

- Add, edit, view, and delete job applications.
- Track applications through five hiring stages.
- View live application counts for each status.
- Search by company name or job role.
- Filter applications using status dashboard tiles.
- Debounced and case-insensitive search.
- Server-side validation for required fields, statuses, URLs, and input lengths.
- Centralized API error handling.
- Loading, empty, and error states.
- Responsive interface with light and dark mode.
- Automated backend API testing.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Testing | Jest, Supertest, mongodb-memory-server |
| Tools | VS Code, Code0, nodemon |
| Configuration | dotenv |

---

## Project Structure

```text
job-tracker/
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/Application.js
│   │   ├── controllers/applicationController.js
│   │   ├── routes/applicationRoutes.js
│   │   ├── middleware/errorHandler.js
│   │   ├── app.js
│   │   └── server.js
│   └── tests/
│       └── applications.test.js
│
└── client/
    └── src/
        ├── components/ApplicationForm.jsx
        ├── api.js
        ├── App.jsx
        └── styles.css
```

## Architecture

React component → api.js → Express route → Controller → Mongoose model → MongoDB.

Errors are forwarded to centralized error-handling middleware using `next(err)`.

### Design Decisions

1. `app.js` and `server.js` are separated to support testing without starting a server.
2. Mongoose schema validation provides a centralized validation approach.
3. Search input is escaped before being used in regular expressions.
4. Frontend API calls are centralized in `api.js`.
5. Vite proxies `/api` requests to the backend during development.

---

## API Documentation

**Base URL:** `http://localhost:5000/api`

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/health` | Health check | 200 |
| GET | `/applications?status=&search=` | List applications | 200 |
| GET | `/applications/stats` | Application statistics | 200 |
| POST | `/applications` | Create application | 201 |
| PUT | `/applications/:id` | Update application | 200 |
| DELETE | `/applications/:id` | Delete application | 204 |

### Application Fields

| Field | Type | Rules |
|---|---|---|
| company | String | Required, max 100 characters |
| role | String | Required, max 100 characters |
| status | String | Wishlist, Applied, Interview, Offer, Rejected |
| link | String | Optional HTTP/HTTPS URL |
| appliedDate | Date | Defaults to current date |
| notes | String | Optional, max 1000 characters |

### Example Error Response

```json
{
  "message": "Validation failed",
  "errors": ["Role is required"]
}
```

---

## Installation and Setup

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB Atlas or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Jaiganesh0407/Job_tracker.git
cd Job_tracker
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/job-tracker
```

For local MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job-tracker
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

---

## Running the Application

Run the backend and frontend in separate terminals.

### Backend

```bash
cd server
npm run dev
```

Backend: `http://localhost:5000`

### Frontend

```bash
cd client
npm run dev
```

Frontend: `http://localhost:5173`

Open `http://localhost:5173` in your browser.

---

## Testing

Run backend tests:

```bash
cd server
npm test
```

The test environment uses `mongodb-memory-server`, so automated tests do not modify your actual MongoDB database.

### Test Scenarios

- Creating job applications.
- Rejecting missing required fields.
- Rejecting invalid statuses and URLs.
- Searching and filtering applications.
- Updating and deleting applications.
- Handling missing records.
- Handling malformed MongoDB IDs.
- Retrieving application statistics.

### Manual Testing

- Add, edit, and delete applications.
- Search by company and job role.
- Filter applications by status.
- Check validation messages.
- Verify empty and error states.
- Verify records in MongoDB Atlas.

---

## AI-Assisted Development – Code0

I used the **Code0 VS Code extension** as an AI-assisted development tool during the development of Job Tracker.

Code0 helped me understand the existing codebase, explore implementation approaches, identify potential issues, and improve code readability.

My workflow involved providing specific instructions, reviewing the generated suggestions, understanding the proposed implementation, and checking compatibility with the existing application.

### Task 1: Backend Validation and Optional Field Handling

**Prompt:**

"Review my Job Tracker backend and identify how empty or whitespace-only values are handled for optional fields such as job links and notes. Suggest a solution that maintains the existing validation rules."

**What Code0 Helped With:**

Code0 helped me understand how optional fields are processed through the backend controller and Mongoose schema. It suggested approaches for handling empty inputs consistently without affecting required-field validation.

**What I Verified:**

- Reviewed the application schema and controller.
- Checked required-field validation for company and role.
- Examined how optional values are handled.
- Considered valid URLs and notes.

**Outcome:**

Improved my understanding of Mongoose validation and backend data handling.

### Task 2: Search and Filtering Functionality

**Prompt:**

"Review my React frontend search and filtering functionality. Help me understand and improve the logic for searching job applications by company name or role while maintaining status-based filtering and debounced search."

**What Code0 Helped With:**

Code0 helped me review the React search logic and understand how search input, application data, and status filters interact.

**What I Verified:**

- Searching by company name.
- Searching by job role.
- Checking case-insensitive search.
- Filtering applications by different statuses.
- Checking the interaction between search and status filters.

**Outcome:**

Improved my understanding of React state management, debounced search, and filtering logic.

### Task 3: API Error Handling and Debugging

**Prompt:**

"Analyze my Express.js API error-handling middleware and application controller. Identify potential issues and explain how validation errors, invalid MongoDB IDs, missing records, and unexpected server errors should be handled."

**What Code0 Helped With:**

Code0 helped me understand centralized error handling and how errors are passed from controllers to Express middleware.

**What I Verified:**

- Reviewed error-handling middleware.
- Checked validation error responses.
- Examined malformed MongoDB ID handling.
- Checked responses for missing records.
- Reviewed automated API tests.

**Outcome:**

Improved my understanding of Express middleware, error propagation, and backend debugging.

### Task 4: React Component Structure and Code Refactoring

**Prompt:**

"Review my Job Tracker React application and identify opportunities to improve code readability and maintainability without changing existing functionality. Explain the responsibilities of the main components and suggest improvements."

**What Code0 Helped With:**

Code0 helped me understand the responsibilities of `ApplicationForm.jsx`, `App.jsx`, and `api.js`, and explore ways to organize application logic.

**What I Verified:**

- Reviewed individual component responsibilities.
- Examined frontend API communication.
- Checked application creation and editing.
- Verified existing search and filtering behavior.

**Outcome:**

Improved my understanding of React component organization and maintainable frontend code.

### Development Reflection

Using Code0 helped me explore unfamiliar sections of the project, understand implementation approaches, and investigate development issues. I learned that AI-generated suggestions should be reviewed rather than accepted blindly.

I focused on understanding the purpose of the code, checking compatibility with the existing application, and using testing and manual verification to evaluate changes. This experience improved my debugging, code-reading, and problem-solving skills.

---

## Known Limitations

- Authentication and individual user accounts are not implemented.
- Application data is shared rather than associated with individual users.
- Pagination is not currently available.
- Empty `link` and `notes` values may be stored as empty strings.
- Frontend automated tests are not included.
- Some development dependencies may report npm audit warnings.

---

## Future Enhancements

- JWT authentication and user-specific applications.
- Pagination and sorting functionality.
- Interview scheduling and follow-up reminders.
- Email and notification alerts.
- Frontend automated testing using React Testing Library.
- Deployment using Render, Railway, Vercel, or Netlify.
- Application analytics and visual dashboards.

---

## Author

**Jai Ganesh Manda**

Email: jaiganeshmanda@gmail.com

GitHub: https://github.com/Jaiganesh0407

---

**Job Tracker – Simplifying Job Application Management with the MERN Stack.**
