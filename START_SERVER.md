# How to Start the Server

## Step 1: Open Terminal/Command Prompt
Open your terminal in the project directory:
```
C:\Users\utsab\OneDrive\Desktop\oms\oms
```

## Step 2: Start the Server

### Option A: Using npm start (Production mode)
```bash
npm start
```

### Option B: Using npm run dev (Development mode with auto-reload)
```bash
npm run dev
```

## Step 3: Check for Success Messages

You should see:
```
MongoDB Connected: <your-cluster-name>
Server is running on port 3000
```

## Step 4: If You See Errors

### Error: "MONGODB_URI is not defined"
- Make sure your `.env` file exists in the root directory
- Check that it contains: `MONGODB_URI=mongodb+srv://...`

### Error: "MongoDB Connection Error"
- Verify your MongoDB Atlas connection string is correct
- Check that your IP address is whitelisted in MongoDB Atlas
- Ensure your username and password are correct
- Make sure the cluster is running

### Error: "Port 3000 already in use"
- Another application is using port 3000
- Change the PORT in your `.env` file to a different number (e.g., 3001)
- Or stop the other application using port 3000

## Step 5: Test in Postman

Once the server is running, test the endpoint:
- **URL:** `http://localhost:3000/api/users/create`
- **Method:** POST
- **Body:** JSON with name, email, password

