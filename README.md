# GOT App - Text Submission Application

A professional Next.js application with a Node.js backend API and modern UI for text submission.

## Features

- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **API Routes**: Next.js API routes for backend functionality
- **Type Safety**: Full TypeScript support for frontend and backend
- **Professional Structure**: Clean, scalable project organization
- **API Client**: Centralized API request handler
- **Health Check**: Built-in health check endpoint

## Project Structure

\\\
src/
 app/
    api/
       health/          # Health check endpoint
       submit/          # Text submission endpoint
    layout.tsx           # Root layout
    page.tsx             # Home page
    globals.css          # Global styles
 components/
    TextInputBox.tsx      # Text input component
 lib/
    api/
       client.ts        # API client
    utils/               # Utility functions
 types/
     index.ts             # Type definitions
\\\

## Getting Started

### Prerequisites

- Node.js 18+ (npm or yarn)

### Installation

1. Install dependencies:
\\\ash
npm install
\\\

2. Run the development server:
\\\ash
npm run dev
\\\

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Health Check
- **Endpoint**: \GET /api/health\
- **Description**: Check if the server is running
- **Response**: 
\\\json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2024-01-01T12:00:00.000Z",
    "uptime": 123.45
  },
  "message": "Server is healthy"
}
\\\

### Submit Text
- **Endpoint**: \POST /api/submit\
- **Description**: Submit text for processing
- **Request Body**:
\\\json
{
  "text": "Your text here"
}
\\\
- **Response**:
\\\json
{
  "success": true,
  "data": {
    "id": "1234567890-abc123def",
    "text": "Your text here",
    "timestamp": "2024-01-01T12:00:00.000Z"
  },
  "message": "Text submitted successfully"
}
\\\

### Retrieve Submissions
- **Endpoint**: \GET /api/submit\
- **Description**: Get all submitted texts
- **Response**:
\\\json
{
  "success": true,
  "data": [
    {
      "id": "1234567890-abc123def",
      "text": "Your text here",
      "timestamp": "2024-01-01T12:00:00.000Z"
    }
  ],
  "message": "Retrieved 1 submissions"
}
\\\

## Available Scripts

- \
pm run dev\ - Start development server
- \
pm run build\ - Build for production
- \
pm start\ - Start production server
- \
pm run lint\ - Run ESLint

## Technologies Used

- **Next.js** - React framework with server-side rendering
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code quality and consistency
- **Node.js** - Runtime environment

## Environment Setup

No additional environment variables required for the default setup. Add to \.env.local\ if needed:

\\\env
NEXT_PUBLIC_API_URL=http://localhost:3000
\\\

## Development Notes

- API responses follow a consistent \ApiResponse<T>\ structure
- The \ApiClient\ class handles all HTTP requests
- Component state management uses React hooks
- All endpoints validate input data

## Production Deployment

1. Build the application:
\\\ash
npm run build
\\\

2. Start the production server:
\\\ash
npm start
\\\

The application is ready to be deployed on Vercel or any Node.js hosting platform.

## Future Enhancements

- Database integration for persistent storage
- User authentication and authorization
- Advanced text processing features
- Real-time updates with WebSockets
- API documentation with Swagger/OpenAPI
