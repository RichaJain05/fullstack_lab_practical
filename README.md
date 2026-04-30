# Course Management System

A Node.js/Express application for managing courses with user authentication.

## Features

- User Registration and Authentication
- Session Management
- Create, Read, Update, Delete (CRUD) courses
- Secure password hashing with bcryptjs
- MongoDB database integration
- Responsive UI

## Project Structure

```
.
├── models/              # Database schemas
│   ├── User.js
│   └── Course.js
├── routes/              # Route handlers
│   ├── auth.js
│   └── courses.js
├── views/               # EJS templates
│   ├── index.ejs
│   ├── register.ejs
│   ├── login.ejs
│   ├── courses.ejs
│   ├── courseNew.ejs
│   ├── courseShow.ejs
│   └── courseEdit.ejs
├── public/              # Static files
│   └── css/
│       └── style.css
├── app.js               # Main application file
├── package.json
├── .env
└── .gitignore
```

## Installation

1. Install dependencies:

   ```
   npm install
   ```

2. Create a `.env` file with your MongoDB URI and other configuration

3. Start MongoDB service

4. Run the application:
   ```
   npm start
   ```
   Or for development with auto-reload:
   ```
   npm run dev
   ```

## Routes

### Authentication

- `GET /register` - Register page
- `POST /register` - Submit registration
- `GET /login` - Login page
- `POST /login` - Submit login
- `GET /logout` - Logout

### Courses

- `GET /courses` - View all courses
- `GET /course/new` - Create new course form
- `POST /courses` - Create new course
- `GET /courses/:id` - View course details
- `GET /courses/:id/edit` - Edit course form
- `POST /courses/:id/edit` - Update course
- `GET /courses/:id/delete` - Delete course

## Features

- **User Model**: Stores user information including gender, phone number, and enrolled courses
- **Course Model**: Manages course details with pricing, duration, and start dates
- **Authentication**: Session-based authentication with password hashing
- **Authorization**: Only logged-in users can create, edit, or delete courses
- **Validation**: Form validation on both client and server side
- **Course Name Protection**: Course names cannot be changed after creation

## Technologies Used

- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- EJS - Template engine
- bcryptjs - Password hashing
- express-session - Session management
- connect-mongo - MongoDB session store
