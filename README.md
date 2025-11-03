# Recipe Data Collection and API Development

This project provides a complete recipe management system with a RESTful API backend and a React frontend.

## Features

- Parse JSON recipe data and store it in a SQLite database with NaN handling
- RESTful API with pagination and advanced search capabilities
- React frontend with table view, filtering, and detailed recipe drawer
- Field-level filtering with operator support (e.g., `>=4.5`, `<=400`)
- Pagination with customizable page sizes (15-50)
- Responsive design

## Project Structure

```
he-proj/
├── config/
│   └── database.js          # Database setup
├── routes/
│   └── recipes.js          # API endpoints
├── services/
│   └── recipeService.js    # Business logic
├── scripts/
│   └── seedDatabase.js     # JSON parser & database seeder
├── utils/
│   ├── numberUtils.js     # NaN handling utilities
│   └── queryParser.js     # Query parameter parser
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/
│   │   └── App.js
│   └── package.json
├── data/                   # Database storage
├── server.js              # Express server
└── package.json
```

## Setup

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Seed the database with your recipe JSON file:
```bash
npm run seed <path-to-your-recipes.json>
```

For example:
```bash
npm run seed recipes.json
```

3. Start the backend server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3001` (or next available port)

**Note:** Make sure the backend server is running before starting the frontend.

## API Endpoints

### Get All Recipes
```
GET /api/recipes?page=1&limit=10
```

### Search Recipes
```
GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5
```

### Get Recipe by ID
```
GET /api/recipes/:id
```

For detailed API documentation, see [API_TESTING.md](./API_TESTING.md)

## Frontend Features

### Recipe Table
- Displays recipes in a table format
- Columns: Title, Cuisine, Rating (with stars), Total Time, Serves, Calories
- Title truncates if too long
- Click any row to view details

### Filtering
- Field-level filters in each column header
- Supports operators for numeric fields:
  - Rating: `>=4.5`, `<=3.0`, `=4.8`
  - Total Time: `<=120`, `>=60`
  - Calories: `<=400`, `>=200`
- Title and Cuisine support partial matching

### Detail Drawer
- Opens from the right side when clicking a table row
- Shows recipe title and cuisine in header
- Displays description, time details (expandable), and nutrition table
- Click outside or close button to dismiss

### Pagination
- Customizable results per page: 15, 20, 25, 30, 40, or 50
- Previous/Next navigation
- Shows current page and total pages

### Empty States
- Displays friendly message when no recipes match filters
- Shows loading spinner while fetching data

## Database Schema

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for detailed database schema information.

## Testing

### API Testing
See [API_TESTING.md](./API_TESTING.md) for API testing examples and instructions.

### Example API Requests

**Get all recipes:**
```bash
curl http://localhost:3000/api/recipes?page=1&limit=10
```

**Search recipes:**
```bash
curl "http://localhost:3000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5"
```

## NaN Handling

When parsing the JSON file:
- Invalid numeric values (NaN, undefined, null, empty strings) in `rating`, `prep_time`, `cook_time`, or `total_time` are automatically converted to `NULL` before storing in the database.

## Technologies Used

### Backend
- Node.js
- Express.js
- SQLite (better-sqlite3)

### Frontend
- React 18
- CSS3

## License

ISC
