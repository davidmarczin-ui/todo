# Todo App

A RESTful API with a React frontend, built to demonstrate Node.js and TypeScript fundamentals.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Frontend:** React, TypeScript, Vite
- **API Style:** RESTful with JSON

## API Endpoints

| Method | Endpoint         | Description                       |
| ------ | ---------------- | --------------------------------- |
| GET    | `/api/todos`     | Fetch all todos                   |
| GET    | `/api/todos/:id` | Fetch single todo                 |
| POST   | `/api/todos`     | Create new todo                   |
| PATCH  | `/api/todos/:id` | Update todo (text or done status) |
| DELETE | `/api/todos/:id` | Delete todo                       |

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd todo
```

2. Install server dependencies:

```bash
cd server
npm install
```

3. Install client dependencies:

```bash
cd ../client
npm install
```

### Running the App

**Terminal 1 - Start the API server:**

```bash
cd server
npm run dev
```

Server runs at `http://localhost:3000`

**Terminal 2 - Start the React frontend:**

```bash
cd client
npm run dev
```

Frontend runs at `http://localhost:5173`

Open `http://localhost:5173` in your browser.
