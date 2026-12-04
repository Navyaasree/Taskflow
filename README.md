# TaskFlow – MERN Stack Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It allows users to create, view, edit, update, and delete tasks through a simple and user-friendly interface.

## Features

- **Add Tasks:** Create tasks with a title and description.
- **View Tasks:** Display all saved tasks.
- **Edit Tasks:** Update existing task details.
- **Manage Status:** Change tasks between Pending and Completed.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Database Storage:** Store tasks permanently using MongoDB Atlas.
- **REST API:** Connect the React frontend with the Express backend.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modeling |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Application functionality |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the example with your own MongoDB Atlas connection string. Never upload your `.env` file to GitHub.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## How It Works

1. Users interact with the TaskFlow interface built with React.
2. React sends HTTP requests to the Express backend.
3. The backend processes requests using Node.js.
4. Mongoose communicates with MongoDB Atlas.
5. Saved task information is returned to the frontend and displayed to the user.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack MERN application.
- Creating and integrating REST APIs.
- Performing CRUD operations.
- Connecting a Node.js backend to MongoDB Atlas.
- Managing frontend state using React Hooks.
- Testing APIs and debugging application errors.

## Future Improvements

- Task filtering by status.
- Dashboard statistics.
- User authentication and personal task management.
- Improved responsive design.

## Author

**Uppu Navyasree**

B.Tech – Artificial Intelligence and Data Science

GitHub: https://github.com/Navyaasree

LinkedIn: https://www.linkedin.com/in/navya-sree-b6ab8532b/
