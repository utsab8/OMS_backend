# OMS Backend

A Node.js backend application for an Online Management System (OMS) with MongoDB Atlas integration.

## Features

- RESTful API with Express.js
- MongoDB Atlas database integration
- User management endpoints
- Course management endpoints
- Environment variable configuration
- Error handling and validation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- MongoDB Atlas connection string

## Installation

1. Clone the repository:
```bash
git clone https://github.com/utsab8/OMS_backend.git
cd OMS_backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/<database-name>?retryWrites=true&w=majority
PORT=3000
```

4. Replace the placeholders in `.env` with your MongoDB Atlas credentials.

## Getting Started

### Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### User Endpoints

- `POST /api/users/create` - Create a new user
  - Body: `{ "name": "string", "email": "string", "password": "string" }`

### Course Endpoints

- Course management endpoints (to be implemented)

## Project Structure

```
OMS_backend/
├── src/
│   ├── config/
│   │   └── database.js       # MongoDB connection configuration
│   ├── controllers/           # Request handlers
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   ├── services/             # Business logic
│   └── app.js                # Express app configuration
├── server.js                 # Server entry point
├── package.json
└── .env                      # Environment variables (not committed)
```

## Documentation

- [Setup Instructions](./SETUP.md) - MongoDB Atlas setup guide
- [Postman Testing Guide](./POSTMAN_TESTING.md) - API testing instructions
- [Server Start Guide](./START_SERVER.md) - Troubleshooting server startup

## Environment Variables

- `MONGODB_URI` - MongoDB Atlas connection string (required)
- `PORT` - Server port (default: 3000)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

ISC

## Author

utsab8

