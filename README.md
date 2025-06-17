# Blog API - NestJS Backend

A robust Blog API built with NestJS, TypeScript, and PostgreSQL featuring JWT authentication, role-based access control, and full CRUD operations for blog posts.

## 🚀 Features

- **User Authentication**: JWT-based authentication with register/login endpoints
- **Role-based Access Control**: Admin and User roles with different permissions
- **Blog Post Management**: Full CRUD operations (Create, Read, Update, Delete)
- **User Management**: Admin-only endpoint to view all users
- **Input Validation**: Comprehensive validation using class-validator
- **Database**: PostgreSQL with TypeORM for robust data management
- **Security**: Password hashing with bcryptjs
- **Pagination**: Built-in pagination support for blog posts

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT with Passport.js
- **Validation**: class-validator
- **Password Hashing**: bcryptjs

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| `POST` | `/auth/register` | Register a new user | Public |
| `POST` | `/auth/login` | Login user | Public |

### Blog Posts

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| `GET` | `/posts` | Get all posts (with pagination) | Public |
| `GET` | `/posts/:id` | Get single post by ID | Public |
| `POST` | `/posts` | Create a new post | Authenticated |
| `PATCH` | `/posts/:id` | Update post (own posts or admin) | Authenticated |
| `DELETE` | `/posts/:id` | Delete post (own posts or admin) | Authenticated |

### Admin

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| `GET` | `/admin/users` | Get all users | Admin only |

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

### 1. Clone the repository

```bash
git clone <repository-url>
cd task-blog
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Configuration

Copy the environment example file:

```bash
cp .env.example .env
```

Update the `.env` file with your database configuration:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=your_db_username
DATABASE_PASSWORD=your_db_password
DATABASE_NAME=blog_api
JWT_SECRET=your_very_secure_jwt_secret_key_here
JWT_EXPIRES_IN=24h
PORT=3000
```

### 4. Database Setup

Create a PostgreSQL database named `blog_api` (or whatever you specified in your .env file).

The application will automatically create the necessary tables when you start it for the first time.

### 5. Run the application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

The API will be available at `http://localhost:3000`

## 🐳 Docker Setup

### Using Docker Compose (Recommended)

The easiest way to run the application with PostgreSQL:

```bash
# Start the application and database
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop the application
docker-compose down
```

### Manual Docker Build

```bash
# Build the image
docker build -t blog-api .

# Run with environment variables
docker run -d \
  -p 3000:3000 \
  -e DATABASE_HOST=your_db_host \
  -e DATABASE_PASSWORD=your_db_password \
  --name blog-api \
  blog-api
```

## 🌱 Database Seeding

To populate your database with sample data:

```bash
# Make sure your database is running and accessible
npm run seed
```

This will create:
- An admin user (`admin` / `admin123`)
- A regular user (`john_doe` / `password123`)
- 3 sample blog posts

**Note**: The seed script will fail if users already exist. Use a fresh database or drop existing tables first.

## 📝 Usage Examples

### Register a new user

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "securepassword",
    "role": "user"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "securepassword"
  }'
```

### Create a blog post (requires authentication)

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My First Blog Post",
    "content": "This is the content of my first blog post."
  }'
```

### Get all posts with pagination

```bash
curl -X GET "http://localhost:3000/posts?page=1&limit=10"
```

## 🔒 Authentication & Authorization

### User Roles

- **USER**: Can create, read, update, and delete their own posts
- **ADMIN**: Can perform all USER actions plus delete any post and view all users

### JWT Token Usage

Include the JWT token in the Authorization header for protected endpoints:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📋 Request/Response Examples

### POST /auth/register

**Request:**
```json
{
  "username": "jane_doe",
  "password": "mypassword",
  "role": "user"
}
```

**Response:**
```json
{
  "id": "uuid-here",
  "username": "jane_doe",
  "role": "user",
  "createdAt": "2023-12-01T10:00:00Z",
  "updatedAt": "2023-12-01T10:00:00Z"
}
```

### POST /auth/login

**Request:**
```json
{
  "username": "jane_doe",
  "password": "mypassword"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "username": "jane_doe",
    "role": "user"
  }
}
```

### GET /posts

**Response:**
```json
{
  "data": [
    {
      "id": "uuid-here",
      "title": "Sample Blog Post",
      "content": "This is a sample blog post content.",
      "author": {
        "id": "uuid-here",
        "username": "jane_doe",
        "role": "user"
      },
      "createdAt": "2023-12-01T10:00:00Z",
      "updatedAt": "2023-12-01T10:00:00Z"
    }
  ],
  "total": 1,
  "page": 1,
  "totalPages": 1
}
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data transfer objects
│   ├── guards/          # Auth guards
│   ├── strategies/      # Passport strategies
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/               # Users module
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── posts/               # Posts module
│   ├── dto/
│   ├── entities/
│   ├── posts.controller.ts
│   ├── posts.service.ts
│   └── posts.module.ts
├── common/              # Shared components
│   ├── decorators/
│   └── guards/
├── config/              # Configuration files
└── main.ts              # Application entry point
```

## 🛡️ Security Features

- Password hashing using bcryptjs
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- Environment variable configuration

## 🚦 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_HOST` | PostgreSQL host | Yes |
| `DATABASE_PORT` | PostgreSQL port | Yes |
| `DATABASE_USERNAME` | Database username | Yes |
| `DATABASE_PASSWORD` | Database password | Yes |
| `DATABASE_NAME` | Database name | Yes |
| `JWT_SECRET` | JWT secret key | Yes |
| `JWT_EXPIRES_IN` | JWT expiration time | Yes |
| `PORT` | Application port | No (defaults to 3000) |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Author

Created with ❤️ using NestJS and TypeScript.
