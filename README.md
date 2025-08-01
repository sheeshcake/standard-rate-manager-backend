# Standard Rate Manager Backend

This is the backend API for the Standard Rate Manager system, providing services for standardized rate management across various transport modes.

## Technology Stack

- **NestJS**: Backend framework
- **TypeScript**: Type-safe JavaScript
- **TypeORM**: Database ORM for PostgreSQL
- **PostgreSQL**: Relational database
- **XLSX**: Library for Excel file processing
- **Multer**: File upload handling
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

## Features

- RESTful API for rate management
- Database schema design per transport mode
- Excel template generation and processing
- Amendment workflow and approval system
- User authentication and authorization
- File upload and processing

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- Yarn package manager
- PostgreSQL 14.x or higher

### Installation

```bash
# Install dependencies
yarn install

# Start the development server
yarn run start:dev

# Production build
yarn run build
```

### Environment Configuration

Create a `.env` file in the project root with the following variables:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=rate_manager

# App
PORT=3000
NODE_ENV=development
```

## Project Structure

```
src/
├── config/         # Configuration files
├── controllers/    # Request handlers
├── dto/            # Data transfer objects
├── entities/       # TypeORM entities
├── enums/          # Typescript enums
├── guards/         # Authentication guards
├── migrations/     # Database migrations
├── modules/        # Feature modules
├── repositories/   # Database repositories
├── services/       # Business logic
├── utils/          # Utility functions
└── main.ts         # Application entry point
```

## Database Models

### Core Entities

1. **Ratesets**
   - Properties: id, name, status, mode, effective_from/to, created_by

2. **Rateset Columns**
   - Properties: id, rateset_id, column_name, data_type, required

3. **Rate Rows**
   - Properties: id, rateset_id, data_json, amendment_id

4. **Amendments**
   - Properties: id, rateset_id, status, created_by, approved_by, created_at

5. **Amendment Logs**
   - Properties: id, amendment_id, action, user_id, timestamp

## API Endpoints

The API documentation is available at `/api/docs` when running the development server.
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
