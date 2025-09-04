# Full-Stack Auth App

A production-ready React + Node.js application with JWT authentication, deployed on Render.com.

## Features
- User registration & login with JWT tokens
- Password hashing with bcrypt
- MongoDB integration
- React frontend with responsive design
- Single service deployment on Render

## Local Development

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud)
- npm or yarn

### Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install:all
   ```

3. Create a `.env` file in the server directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/fullstack-auth
   JWT_SECRET=your-super-secret-jwt-key
   NODE_ENV=development
   ```

4. Start development:
   ```bash
   npm run dev
   ```

## Render Deployment

### Manual Deployment Steps
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your GitHub repository
4. Configure build command:
   ```
   cd client && npm install && npm run build && cd ../server && npm install
   ```
5. Configure start command:
   ```
   cd server && node app.js
   ```
6. Add environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string
   - `NODE_ENV`: production

### Environment Variables on Render
- `MONGODB_URI`: mongodb+srv://username:password@cluster.mongodb.net/dbname
- `JWT_SECRET`: Use a secure random string (256-bit recommended)
- `NODE_ENV`: production

## Project Structure
```
├── client/          # React frontend
├── server/          # Express backend
├── package.json     # Root package.json for monorepo
└── README.md
```

## API Endpoints
- POST /api/auth/register - Register new user
- POST /api/auth/login - User login
- GET /api/auth/profile - Get user profile (protected)
- PUT /api/auth/profile - Update user profile (protected)