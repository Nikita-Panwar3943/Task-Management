# Task Management Web Application

A full-stack task management application built with React, Node.js, Express, and MongoDB Atlas. This application allows users to efficiently create, view, update, and delete tasks with a modern, responsive interface.

## 🚀 Features

- **Full CRUD Operations**: Create, read, update, and delete tasks
- **Task Status Management**: Track tasks as Pending, In Progress, or Completed
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant UI updates when tasks are modified
- **Data Persistence**: All data stored securely in MongoDB Atlas
- **Form Validation**: Client-side and server-side validation for data integrity
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Beautiful icons for the interface
- **Axios**: HTTP client for API communication

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Fast, unopinionated web framework
- **MongoDB**: NoSQL database for data storage
- **Mongoose**: Object modeling for MongoDB
- **CORS**: Cross-Origin Resource Sharing support
- **Helmet**: Security middleware for Express

### Database
- **MongoDB Atlas**: Cloud-hosted MongoDB database

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher) installed
- npm or yarn package manager
- MongoDB Atlas account and cluster
- Git for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-management-app
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your MongoDB Atlas connection string:

```env
# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority

# Server Port
PORT=5000

# Environment
NODE_ENV=development
```

### 3. Install Dependencies

Install backend dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
npm run install-client
```

### 4. Run the Application

Start the backend server:

```bash
npm run dev
```

In a new terminal, start the frontend:

```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📡 API Endpoints

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports filtering and pagination) |
| GET | `/api/tasks/:id` | Get a single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a single task |
| DELETE | `/api/tasks` | Delete multiple tasks (bulk delete) |

### Query Parameters for GET /api/tasks

- `status`: Filter by task status (Pending, In Progress, Completed)
- `page`: Page number for pagination (default: 1)
- `limit`: Number of tasks per page (default: 10)
- `sort`: Sort field and order (default: createdAt, use -createdAt for descending)

## 🎨 UI Components

### Main Features

1. **Task Dashboard**: Overview with task statistics
2. **Task List**: Display all tasks with filtering options
3. **Task Form**: Create and edit tasks with validation
4. **Status Management**: Quick status updates via dropdown
5. **Responsive Design**: Mobile-friendly interface

### Task Fields

- **Title** (Required): Task title (max 100 characters)
- **Description** (Optional): Detailed task description (max 500 characters)
- **Status**: Task status (Pending, In Progress, Completed)

## 🔧 Development

### Project Structure

```
task-management-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   └── package.json
├── models/                 # Mongoose models
│   └── Task.js            # Task model
├── routes/                 # Express routes
│   └── tasks.js           # Task routes
├── server.js              # Express server
├── package.json           # Backend dependencies
└── .env.example           # Environment variables template
```

### Scripts

- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm run client`: Start React development server
- `npm run build`: Build React app for production
- `npm run install-client`: Install frontend dependencies

## 🧪 Testing

### Manual Testing

1. **Create Task**: Test task creation with valid and invalid data
2. **Update Task**: Test task updates including status changes
3. **Delete Task**: Test single and bulk deletion
4. **Filtering**: Test status-based filtering
5. **Pagination**: Test pagination with large datasets
6. **Error Handling**: Test API error responses

### API Testing with Postman

Import the following collection or manually test endpoints:

```json
{
  "info": {
    "name": "Task Management API",
    "description": "API endpoints for task management"
  },
  "item": [
    {
      "name": "Get All Tasks",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/tasks"
      }
    },
    {
      "name": "Create Task",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/tasks",
        "body": {
          "mode": "raw",
          "raw": "{\n  \"title\": \"Sample Task\",\n  \"description\": \"This is a sample task\",\n  \"status\": \"Pending\"\n}"
        }
      }
    }
  ]
}
```

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)

1. Build the React app:
   ```bash
   npm run build
   ```

2. Deploy the `client/build` folder to your preferred hosting platform

### Backend Deployment (Heroku/Railway)

1. Set environment variables on your hosting platform
2. Deploy the application
3. Update the frontend API URL to point to your deployed backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Verify your MongoDB Atlas connection string
   - Check if your IP address is whitelisted in MongoDB Atlas
   - Ensure database user has correct permissions

2. **CORS Error**:
   - Ensure backend CORS is properly configured
   - Check that frontend is making requests to the correct URL

3. **Build Errors**:
   - Clear node_modules and reinstall dependencies
   - Check for version conflicts in package.json

4. **Port Conflicts**:
   - Change the PORT in .env file if port 5000 is in use
   - Ensure React proxy is correctly configured

### Getting Help

- Check the console for detailed error messages
- Verify all environment variables are set correctly
- Ensure MongoDB Atlas cluster is running and accessible
- Check network connectivity and firewall settings

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.
