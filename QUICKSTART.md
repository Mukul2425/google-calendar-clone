# Quick Start Guide

Get your Google Calendar clone up and running in minutes!

## Prerequisites Check

Make sure you have:
- ✅ Python 3.8+ installed
- ✅ Node.js 16+ installed
- ✅ npm or yarn installed

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Create virtual environment (Windows)
python -m venv venv
venv\Scripts\activate

# Create virtual environment (Mac/Linux)
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Start server
python manage.py runserver
```

✅ Backend should be running at `http://localhost:8000`

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

✅ Frontend should be running at `http://localhost:5173`

### 3. Test the Application

1. Open `http://localhost:5173` in your browser
2. Click "Create" button to create a new event
3. Fill in event details and save
4. Navigate between Month, Week, and Day views
5. Click on events to edit or delete them

## Troubleshooting

### Backend Issues

**Port already in use?**
```bash
# Use a different port
python manage.py runserver 8001
```

**Migration errors?**
```bash
# Reset database (CAUTION: deletes all data)
rm db.sqlite3
python manage.py migrate
```

### Frontend Issues

**Port already in use?**
- Change port in `vite.config.js` or use:
```bash
npm run dev -- --port 5174
```

**CORS errors?**
- Make sure backend is running on port 8000
- Check `CORS_ALLOWED_ORIGINS` in `backend/calendar_app/settings.py`

**Module not found?**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the API at `http://localhost:8000/api/events/`
- Check out Django admin at `http://localhost:8000/admin/` (create superuser first)

## Development Tips

- Backend auto-reloads on code changes
- Frontend has hot module replacement (HMR)
- Check browser console for errors
- Use Django admin to directly manage events if needed

Happy coding! 🎉

