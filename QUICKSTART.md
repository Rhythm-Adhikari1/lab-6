# Quick Start Guide

## Setup (One-time)

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
```

### Frontend
```bash
cd frontend
npm install
```

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
python manage.py runserver
```
✅ Backend runs at: http://localhost:8000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend runs at: http://localhost:5173

## 🧪 Testing

### Basic CRUD Testing

1. **READ** - Open http://localhost:5173
   - Should show "No users yet" message

2. **CREATE** - Add a user:
   - Fill in: Name = "Alice", Email = "alice@example.com", Bio = "Test user"
   - Click "Add User"
   - User appears in the list

3. **UPDATE** - Edit the user:
   - Click ✏️ Edit button on the user card
   - Modify the name to "Alice Updated"
   - Click "Update User"
   - Changes appear instantly

4. **DELETE** - Remove the user:
   - Click 🗑️ Delete button
   - Confirm deletion
   - User disappears from list

### Verify in Django Admin

1. Go to http://localhost:8000/admin
2. Create superuser (if not already done):
   ```bash
   cd backend
   python manage.py createsuperuser
   ```
3. Login and view/manage users

### API Testing with curl

```bash
# List all users
curl http://localhost:8000/api/users/

# Create user
curl -X POST http://localhost:8000/api/users/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob",
    "email": "bob@example.com",
    "bio": "A test user"
  }'

# Get specific user (replace 1 with actual user ID)
curl http://localhost:8000/api/users/1/

# Update user
curl -X PUT http://localhost:8000/api/users/1/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Updated",
    "email": "bob@example.com",
    "bio": "Updated bio"
  }'

# Delete user
curl -X DELETE http://localhost:8000/api/users/1/
```

## ✨ Features to Try

- ✅ Create multiple users
- ✅ Edit user information
- ✅ Delete users with confirmation
- ✅ Responsive design (resize browser)
- ✅ Error messages for invalid email
- ✅ Formatted dates
- ✅ Email links in user cards

## 🔍 Debugging

### Check if backend is running:
```bash
curl http://localhost:8000/api/users/
```
Should return JSON with user list.

### Check if frontend can connect:
- Open browser DevTools (F12)
- Check Console tab for errors
- Network tab shows API calls

### Common Issues:
- **"Cannot reach backend"**: Ensure backend is running on port 8000
- **"CORS error"**: Restart backend after changes
- **"Database locked"**: Close other terminals using backend
- **"Port already in use"**: Kill process or use different port

## 📦 Build for Production

### Backend:
See Django production deployment guide

### Frontend:
```bash
cd frontend
npm run build
```
Creates optimized build in `frontend/dist/`
