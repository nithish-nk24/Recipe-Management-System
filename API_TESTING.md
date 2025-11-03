# API Testing Guide

## Setup

1. Start the backend server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## Endpoints

### 1. Get All Recipes (Paginated & Sorted by Rating)

**Request:**
```bash
GET /api/recipes?page=1&limit=10
```

**Example using curl:**
```bash
curl http://localhost:3000/api/recipes?page=1&limit=10
```

**Response:**
```json
{
  "page": 1,
  "limit": 10,
  "total": 50,
  "data": [
    {
      "id": 1,
      "title": "Sweet Potato Pie",
      "cuisine": "Southern Recipes",
      "rating": 4.8,
      "prep_time": 15,
      "cook_time": 100,
      "total_time": 115,
      "description": "Shared from a Southern recipe...",
      "nutrients": {
        "calories": "389 kcal",
        "carbohydrateContent": "48 g",
        "cholesterolContent": "78 mg",
        "fiberContent": "3 g",
        "proteinContent": "5 g",
        "saturatedFatContent": "10 g",
        "sodiumContent": "254 mg",
        "sugarContent": "28 g",
        "fatContent": "21 g"
      },
      "serves": "8 servings"
    }
  ]
}
```

### 2. Search Recipes

**Request:**
```bash
GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5
```

**Example using curl:**
```bash
curl "http://localhost:3000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5"
```

**Query Parameters:**
- `calories` - Filter by calories (supports operators: `=`, `>`, `<`, `>=`, `<=`)
  - Examples: `calories=<=400`, `calories=>=300`, `calories=500`
- `title` - Search by recipe title (partial match)
  - Example: `title=pie`
- `cuisine` - Filter by cuisine (exact match)
  - Example: `cuisine=Southern Recipes`
- `total_time` - Filter by total time in minutes (supports operators)
  - Examples: `total_time=<=120`, `total_time=>=60`
- `rating` - Filter by rating (supports operators)
  - Examples: `rating=>=4.5`, `rating=<3.0`
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 10)

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "Sweet Potato Pie",
      "cuisine": "Southern Recipes",
      "rating": 4.8,
      "prep_time": 15,
      "cook_time": 100,
      "total_time": 115,
      "description": "Shared from a Southern recipe...",
      "nutrients": {
        "calories": "389 kcal",
        "carbohydrateContent": "48 g",
        "cholesterolContent": "78 mg",
        "fiberContent": "3 g",
        "proteinContent": "5 g",
        "saturatedFatContent": "10 g",
        "sodiumContent": "254 mg",
        "sugarContent": "28 g",
        "fatContent": "21 g"
      },
      "serves": "8 servings"
    }
  ]
}
```

### 3. Get Recipe by ID

**Request:**
```bash
GET /api/recipes/:id
```

**Example using curl:**
```bash
curl http://localhost:3000/api/recipes/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Sweet Potato Pie",
    "cuisine": "Southern Recipes",
    "rating": 4.8,
    "prep_time": 15,
    "cook_time": 100,
    "total_time": 115,
    "description": "Shared from a Southern recipe...",
    "nutrients": {
      "calories": "389 kcal",
      "carbohydrateContent": "48 g",
      "cholesterolContent": "78 mg",
      "fiberContent": "3 g",
      "proteinContent": "5 g",
      "saturatedFatContent": "10 g",
      "sodiumContent": "254 mg",
      "sugarContent": "28 g",
      "fatContent": "21 g"
    },
    "serves": "8 servings"
  }
}
```

## Testing Examples

### Search by Title
```bash
curl "http://localhost:3000/api/recipes/search?title=potato"
```

### Search by Cuisine and Rating
```bash
curl "http://localhost:3000/api/recipes/search?cuisine=Southern Recipes&rating=>=4.0"
```

### Search by Calories (Less than 400)
```bash
curl "http://localhost:3000/api/recipes/search?calories=<=400"
```

### Search by Total Time (Less than or equal to 120 minutes)
```bash
curl "http://localhost:3000/api/recipes/search?total_time=<=120"
```

### Combined Filters
```bash
curl "http://localhost:3000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5&page=1&limit=10"
```

## Using Postman

1. Import the following requests into Postman:

**Get All Recipes:**
- Method: GET
- URL: `http://localhost:3000/api/recipes?page=1&limit=10`

**Search Recipes:**
- Method: GET
- URL: `http://localhost:3000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5`

**Get Recipe by ID:**
- Method: GET
- URL: `http://localhost:3000/api/recipes/1`

