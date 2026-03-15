# Postman Testing Guide

## Prerequisites
1. Make sure your server is running:
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

2. Verify MongoDB Atlas connection - you should see:
   ```
   MongoDB Connected: <cluster-name>
   Server is running on port 3000
   ```

## Testing the User Creation Endpoint

### 1. Create User (POST)

**Endpoint:** `http://localhost:3000/api/users/create`

**Method:** `POST`

**Headers:**
- `Content-Type: application/json`

**Body (raw JSON):**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Expected Success Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "__v": 0
  }
}
```

**Error Responses:**

- **400 Bad Request** - Missing required fields:
```json
{
  "error": "Name, email, and password are required"
}
```

- **400 Bad Request** - Duplicate email:
```json
{
  "error": "Email already exists"
}
```

- **500 Internal Server Error** - Server error:
```json
{
  "error": "Failed to create user",
  "message": "<error details>"
}
```

## Step-by-Step Postman Instructions

### Step 1: Create a New Request
1. Open Postman
2. Click **"New"** → **"HTTP Request"**
3. Name it: "Create User"

### Step 2: Configure the Request
1. **Method:** Select `POST` from the dropdown
2. **URL:** Enter `http://localhost:3000/api/users/create`
3. **Headers Tab:**
   - Click **"Headers"** tab
   - Add header:
     - Key: `Content-Type`
     - Value: `application/json`

### Step 3: Add Request Body
1. Click **"Body"** tab
2. Select **"raw"** radio button
3. From the dropdown on the right, select **"JSON"**
4. Paste the JSON body:
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

### Step 4: Send the Request
1. Click the **"Send"** button
2. Check the response in the bottom panel

### Step 5: Test Different Scenarios

#### Test Case 1: Valid User Creation
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "password": "securepass123"
}
```

#### Test Case 2: Missing Fields (Should return 400)
```json
{
  "name": "Test User"
}
```

#### Test Case 3: Duplicate Email (Should return 400)
Use the same email from Test Case 1:
```json
{
  "name": "Another User",
  "email": "jane.smith@example.com",
  "password": "differentpass"
}
```

## Testing Other Endpoints (When Enabled)

### Get All Users (GET)
- **URL:** `http://localhost:3000/api/users`
- **Method:** `GET`
- **No body required**

### Get User by ID (GET)
- **URL:** `http://localhost:3000/api/users/:id`
- **Method:** `GET`
- Replace `:id` with actual user ID from MongoDB

### Update User (PUT)
- **URL:** `http://localhost:3000/api/users/:id`
- **Method:** `PUT`
- **Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

### Delete User (DELETE)
- **URL:** `http://localhost:3000/api/users/:id`
- **Method:** `DELETE`
- **No body required**

## Troubleshooting

### Connection Refused
- Make sure the server is running on port 3000
- Check if another application is using port 3000

### MongoDB Connection Error
- Verify your `.env` file has the correct `MONGODB_URI`
- Check MongoDB Atlas network access (whitelist your IP)
- Verify database credentials

### Validation Errors
- Ensure all required fields are provided
- Check email format is valid
- Verify password meets any requirements

