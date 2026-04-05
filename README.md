# Django REST Framework + React CRUD Application

A full-stack CRUD application for managing users with Django REST Framework backend and React frontend.

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Project Architecture](#project-architecture)

## 📁 Project Structure

```
lab-6/
├── backend/
│   ├── config/
│   │   ├── settings.py            # Django settings
│   │   ├── urls.py                # Main URL routing
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── users/
│   │   ├── models.py              # User model
│   │   ├── serializers.py         # Serializers for API
│   │   ├── views.py               # ViewSets for CRUD
│   │   ├── urls.py                # API routes
│   │   ├── admin.py               # Admin registration
│   │   └── migrations/
│   ├── db.sqlite3                 # SQLite database
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── client.js           # Axios API client
    │   ├── components/
    │   │   ├── UserForm.jsx        # Form for creating/editing
    │   │   ├── UserForm.css
    │   │   ├── UserCard.jsx        # User display card
    │   │   ├── UserCard.css
    │   │   ├── EditUserModal.jsx   # Modal for editing
    │   │   └── EditUserModal.css
    │   ├── App.jsx                 # Main app component
    │   ├── App.css
    │   ├── index.css
    │   ├── main.jsx
    │   └── assets/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── node_modules/
```

## ✨ Features

- **Create Users**: Add new users with name, email, and bio
- **Read Users**: View all users in a responsive grid layout
- **Update Users**: Edit user information via modal dialog
- **Delete Users**: Remove users with confirmation
- **Real-time Updates**: Instant UI updates after operations
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Django Admin**: Manage users through Django admin panel

## 📦 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- pip

## 🚀 Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment (optional but recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Create superuser for admin access (optional):
```bash
python manage.py createsuperuser
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## ▶️ Running the Application

### Start the Backend

```bash
cd backend
python manage.py runserver
```

The backend will run on `http://localhost:8000`

### Start the Frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### Access the Application

- **User Management App**: http://localhost:5173
- **Django Admin**: http://localhost:8000/admin
- **API Browser**: http://localhost:8000/api/users

## 📡 API Endpoints

All endpoints are prefixed with `/api/`

### Users Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/` | List all users |
| GET | `/api/users/{id}/` | Get specific user |
| POST | `/api/users/` | Create new user |
| PUT | `/api/users/{id}/` | Update user (full) |
| PATCH | `/api/users/{id}/` | Update user (partial) |
| DELETE | `/api/users/{id}/` | Delete user |

### Example Request/Response

**Create User (POST /api/users/)**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "bio": "Software developer from New York"
}
```

**Response**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "bio": "Software developer from New York",
  "created_at": "2024-04-05T10:30:00Z"
}
```

## 🏗️ Project Architecture

### Backend Architecture

- **Model**: User model with fields for name, email, bio, and created_at
- **Serializer**: UserSerializer for API serialization/deserialization
- **ViewSet**: ModelViewSet providing full CRUD functionality
- **URL Routing**: DefaultRouter for automatic URL generation
- **CORS**: django-cors-headers for frontend communication

### Frontend Architecture

- **State Management**: React Hooks (useState, useEffect)
- **API Communication**: Axios with custom client
- **Component Structure**:
  - App.jsx: Main orchestrator component
  - UserForm: Reusable form for create/update
  - UserCard: User display component
  - EditUserModal: Modal wrapper for editing
- **Styling**: CSS modules and scoped styles
- **Build Tool**: Vite for fast development and optimized builds

## 🔧 Development

### Adding New Features

To add a new field to the User model:

1. Update `backend/users/models.py`
2. Create migration: `python manage.py makemigrations`
3. Apply migration: `python manage.py migrate`
4. Update `backend/users/serializers.py` to include new field
5. Update frontend form components as needed

### Testing the API

Use tools like Postman or curl:

```bash
# Create user
curl -X POST http://localhost:8000/api/users/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","bio":"Test"}'

# Get all users
curl http://localhost:8000/api/users/

# Update user
curl -X PUT http://localhost:8000/api/users/1/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","bio":"Updated"}'

# Delete user
curl -X DELETE http://localhost:8000/api/users/1/
```

## 🐛 Troubleshooting

### CORS Issues
If you get CORS errors, ensure:
- Backend CORS middleware is properly configured
- `http://localhost:5173` is in `CORS_ALLOWED_ORIGINS` in settings.py
- Both servers are running

### Backend Connection Issues
If frontend can't connect to backend:
- Ensure backend is running on `http://localhost:8000`
- Check if port 8000 is available
- Verify API URL in `frontend/src/api/client.js`

### Database Issues
To reset the database:
```bash
rm backend/db.sqlite3
python manage.py migrate
```

## 📝 License

This project is open source and available for educational purposes.
