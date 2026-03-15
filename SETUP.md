# MongoDB Atlas Setup Instructions

## Prerequisites
- A MongoDB Atlas account (sign up at https://www.mongodb.com/cloud/atlas)
- Your MongoDB Atlas connection string

## Setup Steps

### 1. Create a `.env` file in the root directory

Create a `.env` file in the root of your project with the following content:

```
DB_URL=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/<database-name>?retryWrites=true&w=majority
PORT=3000
```

### 2. Get your MongoDB Atlas Connection String

1. Log in to your MongoDB Atlas account
2. Go to your cluster and click "Connect"
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<username>` and `<password>` with your database user credentials
6. Replace `<cluster-name>` with your actual cluster name
7. Replace `<database-name>` with your desired database name (e.g., "oms" or "cms_backend")

### 3. Example `.env` file:

```
DB_URL=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/oms?retryWrites=true&w=majority
PORT=3000
```

### 4. Start the Server

Run the following command to start your server:

```bash
npm run dev
```

or

```bash
npm start
```

The server will automatically connect to MongoDB Atlas when it starts.

## Troubleshooting

- **Connection Error**: Make sure your IP address is whitelisted in MongoDB Atlas (Network Access)
- **Authentication Error**: Verify your username and password are correct
- **Connection String Format**: Ensure your connection string follows the format: `mongodb+srv://username:password@cluster.mongodb.net/database`




