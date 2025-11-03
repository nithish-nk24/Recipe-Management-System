# Troubleshooting Guide

## "No Results" Message Appears

If you see "No recipes found. Try adjusting your filter", follow these steps:

### 1. Verify Database is Seeded

Make sure you've seeded the database:
```bash
npm run seed recipes.json
```

You should see: "✓ Inserted: X recipes"

### 2. Check Backend Server is Running

The backend server must be running on port 3000. Start it with:
```bash
npm start
```

You should see: "Server is running on http://localhost:3000"

### 3. Test API Directly

Open your browser and navigate to:
```
http://localhost:3000/api/recipes?page=1&limit=10
```

You should see JSON data with recipes.

Or test with the health endpoint:
```
http://localhost:3000/health
```

### 4. Check Browser Console

Open browser DevTools (F12) and check:
- **Console tab**: Look for any error messages
- **Network tab**: Check if the API request is being made and what response you get

Common issues:
- CORS errors: Make sure CORS is enabled in server.js
- 404 errors: Make sure the server is running on port 3000
- Network errors: Check the proxy setting in frontend/package.json

### 5. Verify Frontend is Using Correct Port

The frontend should run on a different port (usually 3001) and proxy requests to the backend on port 3000.

Make sure:
1. Backend runs on port 3000: `npm start` (in root directory)
2. Frontend runs on port 3001: `cd frontend && npm start` (in frontend directory)

### 6. Clear Browser Cache

Sometimes cached data can cause issues. Try:
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Open in incognito/private mode

### 7. Check Database File

Verify the database file exists:
```bash
ls data/recipes.db
```

If it doesn't exist, re-run the seed script.

### 8. Check API Response Format

The API should return:
```json
{
  "page": 1,
  "limit": 10,
  "total": 8,
  "data": [...]
}
```

If the format is different, check the routes/recipes.js file.

## Common Error Messages

### "Error fetching recipes"
- Backend server is not running
- Wrong API endpoint URL
- Network connectivity issue

### "No recipes found"
- Database is empty (need to seed)
- Filters are too restrictive
- API endpoint returning empty array

### CORS errors
- Already handled by cors middleware in server.js
- If still occurs, check server.js has `app.use(cors());`

## Quick Verification Steps

1. ✅ Database seeded: `npm run seed recipes.json`
2. ✅ Backend running: `npm start` (see "Server is running...")
3. ✅ Frontend running: `cd frontend && npm start`
4. ✅ Browser can access: `http://localhost:3000/api/recipes`

## Still Having Issues?

Check the browser console (F12) for specific error messages and share them for further debugging.


