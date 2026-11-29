# To-Do List

A full stack to-do list application with a Python FastAPI backend and a React frontend. Users can add, edit, complete and delete tasks through a simple web interface that talks to the backend API.

## Features

- Add new tasks
- Edit existing tasks
- Mark tasks as complete
- Delete tasks
- REST API backend built with Python and FastAPI
- Backend organized into routers, services, models and a database layer
- React frontend connected to the API
- Interactive API documentation generated automatically by FastAPI

## Tech Stack

- **Backend:** Python, FastAPI
- **Frontend:** React.js, JavaScript, HTML, CSS

## Project Structure

```
TO-DO-List/
├── backend/to_do_list/
│   ├── main.py        # App entry point
│   ├── router/        # API routes
│   ├── services/      # Business logic
│   ├── model/         # Data models
│   └── database/      # Database connection
└── frontend/To-do-list/   # React frontend
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Tejareddy0921/TO-DO-List.git
cd TO-DO-List
```

### 2. Start the backend

```bash
cd backend/to_do_list
pip install fastapi "uvicorn[standard]"
uvicorn main:app --reload
```

The API runs at `http://localhost:8000`.
Interactive API documentation is available at `http://localhost:8000/docs`.

### 3. Start the frontend

```bash
cd frontend/To-do-list
npm install
npm run dev
```

Open the address shown in the terminal in your browser.

## Author

**Bheemireddy Teja Bhanu Prakash Reddy**
[GitHub](https://github.com/Tejareddy0921) | [LinkedIn](https://www.linkedin.com/in/bheemireddyteja-bhanu-prakash-reddy-python)
