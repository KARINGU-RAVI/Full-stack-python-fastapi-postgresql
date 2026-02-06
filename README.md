# Employee Management System

Full-stack Employee Management System using FastAPI, PostgreSQL, and React.

This guide explains the project from start to finish: how it is structured, how it runs end-to-end, what happens in each layer, and how to troubleshoot common issues.

## Project Structure

```
backend/
  app/
    core/
      config.py
    routes/
      employee.py
    __init__.py
    crud.py
    database.py
    main.py
    models.py
    schemas.py
  requirements.txt
  .env
frontend/
  public/
    index.html
  src/
    components/
      EmployeeCard.js
      EmployeeForm.js
      Navbar.js
    pages/
      AddEmployee.js
      EditEmployee.js
      EmployeeList.js
    services/
      api.js
    App.js
    index.js
    styles.css
  package.json
```

## Prerequisites

- Python 3.13.7
- Node.js 18+
- PostgreSQL 15+

## Backend Setup (FastAPI)

1. Create a PostgreSQL database named `employees_db`.
2. Update [backend/.env](backend/.env) with your credentials.
3. Create and activate a virtual environment, then install deps:

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

4. Start the API server:

```bash
uvicorn app.main:app --reload
```

The API will run on `http://127.0.0.1:8000` and auto-create the `employees` table.

## Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

The UI will run on `http://localhost:3000` (or `http://localhost:3001` if 3000 is busy).

## Environment Configuration

Backend .env file: [backend/.env](backend/.env)

```
DATABASE_URL=postgresql://postgres:password@localhost:5432/employees_db
CORS_ORIGINS=http://localhost:3000,http://localhost:3001,http://127.0.0.1:3001
```

- `DATABASE_URL` tells SQLAlchemy which PostgreSQL instance to use.
- `CORS_ORIGINS` must include the exact frontend URL so the browser can call the API.

## How the App Executes (End-to-End)

### 1) FastAPI startup

- [backend/app/main.py](backend/app/main.py) creates the FastAPI app.
- CORS middleware is configured using [backend/app/core/config.py](backend/app/core/config.py).
- On startup, `Base.metadata.create_all(bind=engine)` auto-creates tables in PostgreSQL.

### 2) Database connection

- [backend/app/database.py](backend/app/database.py) creates the SQLAlchemy engine using `DATABASE_URL`.
- Each API request gets a DB session through `get_db()`.

### 3) Data model

- [backend/app/models.py](backend/app/models.py) defines the `Employee` SQLAlchemy model.
- Fields map to the `employees` table columns, including timestamps.

### 4) API layer

- [backend/app/routes/employee.py](backend/app/routes/employee.py) defines the REST endpoints:
  - `POST /employees`
  - `GET /employees`
  - `GET /employees/{id}`
  - `PUT /employees/{id}`
  - `DELETE /employees/{id}`
- Input/output is validated with Pydantic schemas from [backend/app/schemas.py](backend/app/schemas.py).

### 5) CRUD layer

- [backend/app/crud.py](backend/app/crud.py) contains reusable DB operations.
- Search and department filters are applied inside `get_employees()`.

### 6) Frontend data flow

- [frontend/src/services/api.js](frontend/src/services/api.js) wraps all API calls with Axios.
- [frontend/src/pages/EmployeeList.js](frontend/src/pages/EmployeeList.js) loads employees and renders cards.
- [frontend/src/pages/AddEmployee.js](frontend/src/pages/AddEmployee.js) posts new employees.
- [frontend/src/pages/EditEmployee.js](frontend/src/pages/EditEmployee.js) fetches and updates employees.

### 7) Request lifecycle example

1. User opens `http://localhost:3001` in the browser.
2. React mounts `EmployeeList` and calls `GET /employees`.
3. Browser sends request to `http://127.0.0.1:8000/employees`.
4. FastAPI route receives request, opens DB session, runs the query.
5. Results are returned as JSON (list of employees).
6. React receives the JSON and renders `EmployeeCard` components.

## Example API Requests

## Example API Requests

Create employee:

```bash
curl -X POST http://localhost:8000/employees \
  -H "Content-Type: application/json" \
  -d "{\"first_name\":\"Jane\",\"last_name\":\"Doe\",\"email\":\"jane.doe@example.com\",\"phone_number\":\"123456789\",\"department\":\"Engineering\",\"designation\":\"Backend Engineer\",\"salary\":90000,\"date_of_joining\":\"2024-01-15\",\"employment_status\":\"Active\"}"
```

List employees:

```bash
curl "http://localhost:8000/employees?search=jane&department=Engineering"
```

Update employee:

```bash
curl -X PUT http://localhost:8000/employees/1 \
  -H "Content-Type: application/json" \
  -d "{\"department\":\"Platform\",\"employment_status\":\"Inactive\"}"
```

Delete employee:

```bash
curl -X DELETE http://localhost:8000/employees/1
```

## Sample Employee JSON

```json
{
  "first_name": "Jane",
  "last_name": "Doe",
  "email": "jane.doe@example.com",
  "phone_number": "123456789",
  "department": "Engineering",
  "designation": "Backend Engineer",
  "salary": 90000,
  "date_of_joining": "2024-01-15",
  "employment_status": "Active"
}
```

## Common Issues and Fixes

### CORS error in the browser

- Make sure `CORS_ORIGINS` includes the exact frontend URL.
- Restart the backend after changing [backend/.env](backend/.env).

### Data exists in DB but UI shows empty

- Open `http://127.0.0.1:8000/employees` in a browser.
- If data appears there but not in UI, check Network tab for errors.
- On Windows, prefer `http://127.0.0.1:8000` in [frontend/src/services/api.js](frontend/src/services/api.js).

### Backend won’t start

- Make sure the command is exactly:

```bash
uvicorn app.main:app --reload
```

- Install missing deps:

```bash
pip install -r requirements.txt
```

## Notes

- Search, department filter, and pagination are supported via `GET /employees` query params: `search`, `department`, `skip`, `limit`.
