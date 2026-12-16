# Job Tracker – MERN Stack

A full-stack job application tracking system built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

Job Tracker helps job seekers organize and manage their job applications through a structured hiring pipeline:

**Wishlist → Applied → Interview → Offer → Rejected**

Instead of managing applications across spreadsheets, emails, and bookmarks, users can track company details, job roles, application status, dates, job links, and personal notes in one centralized dashboard.

**GitHub Repository:** https://github.com/Jaiganesh0407/Job_tracker

---

## Features

- **Job Application Management:** Add, edit, view, and delete job applications.
- **Application Status Pipeline:** Track applications across Wishlist, Applied, Interview, Offer, and Rejected.
- **Live Status Statistics:** View application counts for each hiring stage.
- **Search Functionality:** Search applications by company name or job role.
- **Status Filtering:** Filter applications by clicking the status dashboard tiles.
- **Debounced Search:** Prevent unnecessary search requests while typing.
- **Server-side Validation:** Validate required fields, application statuses, URLs, and input lengths.
- **Centralized Error Handling:** Consistent API error responses for validation errors, invalid IDs, missing resources, and server errors.
- **Loading and Empty States:** User-friendly feedback during data fetching and when no applications are available.
- **Responsive Design:** Interface adapts to different screen sizes.
- **Light and Dark Mode:** Supports both visual themes.
- **Automated API Testing:** Backend testing using Jest, Supertest, and an in-memory MongoDB database.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API Testing | Jest, Supertest |
| Test Database | mongodb-memory-server |
| Development Tools | VS Code, Code0, nodemon |
| Configuration | dotenv |

---

## Project Architecture

```text
job-tracker/
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── Application.js
│   │   ├── controllers/
│   │   │   └── applicationController.js
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── tests/
│       └── applications.test.js
│
└── client/
    └── src/
        ├── components/
        │   └── ApplicationForm.jsx
        ├── api.js
        ├── App.jsx
        └── styles.css
```

### Application Request Flow

```text
React Frontend
      |
      v
   api.js
      |
      v
Express Routes
      |
      v
  Controller
      |
      v
 Mongoose Model
      |
      v
   MongoDB
```

Errors are forwarded to centralized error-handling middleware to provide consistent JSON responses.

---

## Design Decisions

1. **Separation of Application and Server:** The Express application (`app.js`) and server startup (`server.js`) are separated so automated tests can import the application without starting a database connection or opening a network port.

2. **Schema-based Validation:** Mongoose schema validation provides a centralized location for validating application fields. Update operations use `runValidators: true`.

3. **Secure Search:** Search input is escaped before being used in regular expressions to reduce the risk of regular-expression injection.

4. **Centralized API Communication:** Frontend API requests are organized in `api.js`, making communication with the backend easier to maintain.

5. **Vite Development Proxy:** Vite forwards `/api` requests to the backend during development, avoiding hard-coded API URLs in the frontend.

---

## API Documentation

**Base URL:** `http://localhost:5000/api`

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/health` | API health check | 200 |
| GET | `/applications?status=&search=` | Retrieve applications with optional filters | 200 |
| GET | `/applications/stats` | Get application counts by status | 200 |
| POST | `/applications` | Create a new application | 201 |
| PUT | `/applications/:id` | Update an existing application | 200 |
| DELETE | `/applications/:id` | Delete an application | 204 |

### Application Data Fields

| Field | Type | Description |
|---|---|---|
| company | String | Company name (required, max 100 characters) |
| role | String | Job role (required, max 100 characters) |
| status | String | Wishlist, Applied, Interview, Offer, or Rejected |
| link | String | Optional job application URL |
| appliedDate | Date | Application date (defaults to current date) |
| notes | String | Optional notes (max 1000 characters) |

### Example API Error Response

```json
{
  "message": "Validation failed",
  "errors": ["Role is required"]
}
```

---

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js 18 or newer
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Jaiganesh0407/Job_tracker.git
cd Job_tracker
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/job-tracker
```

For a local MongoDB installation:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job-tracker
```

For MongoDB Atlas, make sure your IP address is allowed under Network Access.

### 3. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
```

---

## Running the Application

The frontend and backend must run in separate terminals.

### Terminal 1 – Backend

```bash
cd server
npm run dev
```

Backend API:

`http://localhost:5000`

### Terminal 2 – Frontend

```bash
cd client
npm run dev
```

Frontend:

`http://localhost:5173`

Open `http://localhost:5173` in your browser to access Job Tracker.

---

## Testing

The backend uses Jest and Supertest for automated API testing.

Run the following command:

```bash
cd server
npm test
```

The tests use `mongodb-memory-server`, so they do not modify your actual MongoDB database.

### Tested Scenarios

- Creating a job application.
- Rejecting applications with missing required fields.
- Rejecting invalid application statuses.
- Rejecting malformed job URLs.
- Filtering applications by status.
- Searching applications by text.
- Updating existing applications.
- Deleting applications.
- Returning 404 when an application does not exist.
- Returning 400 for malformed MongoDB IDs.
- Retrieving application statistics.

### Manual Browser Testing

The following functionality was manually checked during development:

- Adding, editing, and deleting applications.
- Searching by company and job role.
- Filtering using application status tiles.
- Displaying validation messages.
- Showing empty states.
- Handling backend connection failures.
- Checking saved records in MongoDB Atlas.

---

## AI-Assisted Development – Code0

Code0 was used as an AI-assisted development tool during the development of this project.

It supports the development workflow by helping with code understanding, implementation suggestions, debugging, and code improvements.

The development approach involves reviewing AI-generated suggestions, understanding the modified code, and independently verifying functionality before accepting changes.

### Code0 Development Tasks

The following tasks are planned as suitable Code0-assisted improvements. Their prompts, generated changes, verification results, and outcomes should be completed using the actual Code0 sessions.

#### Task 1: Empty-String Cleanup

**Objective:** Improve handling of optional fields such as `link` and `notes`.

**Prompt:**
> Inspect my Job Tracker backend and improve how empty or whitespace-only values are handled for optional fields such as link and notes. Keep existing validation intact, apply consistent behavior to create and update operations, and add appropriate Jest tests. Explain all changes.

**Code0 Contribution:** To be documented after reviewing the generated code.

**Independent Verification:**
- Test empty optional fields.
- Test whitespace-only values.
- Test valid URLs and notes.
- Run the backend test suite.

**Outcome:** Pending implementation and verification.

#### Task 2: Application Pagination

**Objective:** Improve application listing when the number of job records increases.

**Prompt:**
> Implement pagination for the Job Tracker application list. Update the backend API to support page number and page size, return the total number of records and total pages, and integrate pagination controls into the React frontend. Preserve existing search and status filtering. Explain the modified files.

**Code0 Contribution:** To be documented after reviewing the generated code.

**Independent Verification:**
- Check the first and last pages.
- Verify next and previous navigation.
- Check behavior when no records exist.
- Verify search and status filtering with pagination.
- Run backend tests.

**Outcome:** Pending implementation and verification.

#### Task 3: API Error Handling Refactoring

**Objective:** Improve consistency and maintainability of API error handling.

**Prompt:**
> Review the existing Express error-handling middleware and frontend API utility. Suggest a minimal refactoring to improve error handling and maintain consistent API error messages. Preserve existing HTTP status codes and validation behavior. Explain the changes and provide relevant tests.

**Code0 Contribution:** To be documented after reviewing the generated code.

**Independent Verification:**
- Test invalid MongoDB IDs.
- Test validation errors.
- Test missing application records.
- Check server error responses.
- Run the automated API tests.

**Outcome:** Pending implementation and verification.

#### Task 4: Frontend Search and Filter Refactoring

**Objective:** Improve the maintainability of frontend search and status-filter logic.

**Prompt:**
> Review the Job Tracker React frontend, especially App.jsx. Identify opportunities to improve the search and status-filter logic without changing the existing UI or functionality. Preserve debounced search, case-insensitive matching, and status filtering. Explain the changes and any edge cases.

**Code0 Contribution:** To be documented after reviewing the generated code.

**Independent Verification:**
- Search using company names.
- Search using job roles.
- Check case-insensitive search.
- Combine search with status filtering.
- Verify that existing UI behavior remains unchanged.

**Outcome:** Pending implementation and verification.

### Code0 Development Reflection

Code0 provides assistance with understanding existing code, identifying potential improvements, and implementing development tasks. However, AI-generated code must be reviewed and tested before integration. This project emphasizes understanding the implementation, verifying changes independently, and maintaining existing functionality.

*Note: Only tasks actually completed with Code0 should be presented as completed in the final evaluation submission. Replace the pending sections with actual generated changes, verification results, and commit references.*

---

## Known Limitations

- No authentication or individual user accounts.
- Applications are currently shared rather than associated with individual users.
- Pagination is not currently implemented.
- Empty `link` and `notes` values may be stored as empty strings.
- Frontend automated tests are not currently included.
- Some development dependencies may report npm audit warnings.

---

## Future Enhancements

- JWT authentication and user-specific application management.
- Pagination and sorting functionality.
- Application follow-up reminders.
- Interview scheduling and notification features.
- Frontend automated testing with React Testing Library.
- Deployment using Render, Railway, Vercel, or Netlify.
- Application analytics and visual dashboards.

---

## Author

**Jai Ganesh Manda**

Email: jaiganeshmanda@gmail.com

GitHub: https://github.com/Jaiganesh0407

---

*Built as a full-stack MERN project to simplify and organize job application management.*
