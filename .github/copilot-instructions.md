<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# NestJS Blog API Project Instructions

This is a NestJS TypeScript blog API project with the following features:
- JWT-based authentication with role-based access control
- CRUD operations for blog posts
- User management with admin privileges
- PostgreSQL database with TypeORM
- Input validation and error handling
- Clean architecture with modules, services, and controllers

## Key Technologies:
- NestJS framework
- TypeScript
- PostgreSQL with TypeORM
- JWT authentication
- Passport.js for authentication strategies
- bcryptjs for password hashing
- class-validator for input validation

## Project Structure:
- `/src/auth` - Authentication module (login, register, guards, strategies)
- `/src/users` - User management module
- `/src/posts` - Blog posts CRUD module
- `/src/common` - Shared utilities, decorators, and guards
- `/src/config` - Configuration files
