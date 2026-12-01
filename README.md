## Event Management API:

A RESTful Event Management API built with Node.js, Express.js, TypeScript, and PostgreSQL.

This application provides APIs for user authentication, event management, ticket booking, and booking cancellation. It follows a modular architecture to keep the codebase organized, maintainable, and scalable.

- --------------------------------------------------------------------------

**github link** - https://github.com/anamulhaque378732/eventhive-api

**Interview video link** () - 

**Backend deploy link** () -


- ---------------------------------------------------------------------

## Technologies Used:

- **Node.js** - JavaScript runtime environment.
- **Express.js** - Backend web framework.
- **TypeScript** -  Static type checking.
- **PostgreSQL** - Relational database.
- **Neon DB** - Cloud-hosted PostgreSQL database.
- **bcrypt** -  Password hashing.
- **jsonwebtoken** -  Authentication and authorization.
- **dotenv** -  Environment variable management.
- **CORS** - Cross-Origin Resource Sharing.

- --------------------------------------------------------

## Key Features

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization (Attendee and Organizer).
- Create, update, delete, and retrieve events.
- Search and filter events.
- Book event tickets.
- Cancel existing bookings.
- Automatic seat availability management.
- Booking ownership verification.
- Centralized global error handling.

- ----------------------------------------------------------------------
 
## Project Architecture

This project follows a modular architecture to organize application features into separate modules.

Each module contains its own routes, controllers, services, and interfaces.

- **Routes:** Define API endpoints and connect them to controllers.
- **Controllers:** Handle incoming requests and send HTTP responses.
- **Services:** Manage business logic and application operations.
- **Interfaces:** Define TypeScript types and data structures.
- **Middlewares:** Handle authentication, authorization, validation, and errors.

This structure improves code organization, maintainability, and scalability.

- --------------------------------------------------------------------------

## Folder Structure


``` text
eventhive-api/
│
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.route.ts
│   │   │   └── auth.interface.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.service.ts
│   │   │   ├── event.route.ts
│   │   │   └── event.interface.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.service.ts
│   │       ├── booking.route.ts
│   │       └── booking.interface.ts
│   │
│   ├── middlewares/
│   │   ├── globalErrorHandler.ts
│   │   └── validateRequest.ts
│   │
│   ├── utils/
│   │   └── jwtHelpers.ts
│   │   └── express.d.ts
│   │
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```
- -------------------------------------------------------------------------

## Installation and Setup

 1. Clone the repository : git clone https://github.com/anamulhaque378732/eventhive-api

2. Navigate to the project directory: cd eventhive-api

3. Install dependencie : npm install

4. Configure environment variables
    - Create a .env file in the project root directory and add the required environment variables.

 5. Start the development server: npm run dev

- -----------------------------------------------------------------------------

 ## Environment Variables

Create a .env file in the root directory.

- PORT=5000

- DATABASE_URL=your_neon_database_url

- JWT_SECRET=your_jwt_secret

- JWT_EXPIRES_IN=7d

- --------------------------------------------------------------------------

## Available Scripts

   Command       --->         Description 

  npm install    --->         Install project dependencies 
  npm run dev    --->         Start the development server 
  npm run build  --->         Build the TypeScript project 
  npm start      --->         Start the production server 

- --------------------------------------------------------------------------


 ## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/v1/auth/register` | Register a new user | Public |
| POST | `/api/v1/auth/login` | Login user | Public |

### Events

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/v1/events` | Create an event | Organizer |
| GET | `/api/v1/events` | Get all events | Public |
| GET | `/api/v1/events/:id` | Get event details | Public |
| PATCH | `/api/v1/events/:id` | Update an event | Organizer |
| DELETE | `/api/v1/events/:id` | Delete an event | Organizer |

### Bookings

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|

| POST | `/api/v1/bookings` | Book event tickets | Authenticated |
| GET | `/api/v1/bookings` | Get bookings | Authenticated |
| PATCH | `/api/v1/bookings/:id/cancel` | Cancel a booking | Booking owner |

 - --------------------------------------------------------------------------------

## Error Handling

The application uses centralized global error handling to manage errors consistently across the application.

It handles:

- Validation errors.
- Authentication and authorization errors.
- Database errors.
- Resource not found errors.
- Unexpected server errors.

All errors are returned in a consistent JSON response format with appropriate HTTP status codes.

- ----------------------------------------------------------------------------------------


  

## Database

This project uses PostgreSQL as its relational database, hosted on Neon.

The `pg` package is used to connect the Node.js application with the PostgreSQL database.

Database operations include:

- User management.
- Event management.
- Ticket booking.
- Booking status management.
- Relational data management using foreign keys.



