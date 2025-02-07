# Next_Lesson03: Routing and Special Next.js Files

## Overview

This tutorial covers Next.js 13+ App Router implementation, including file-system based routing, special files, and API routes.

## Project Structure

```
/next_lesson03
├── app/
│   ├── api/
│   │   └── users/
│   │       └── route.js         # API endpoints
│   ├── components/
│   │   ├── Navigation.js        # Navigation component
│   │   └── LoadingSkeleton.js   # Loading state component
│   ├── posts/
│   │   ├── [postId]/
│   │   │   ├── page.js         # Dynamic post page
│   │   │   └── loading.js      # Post loading state
│   │   ├── new/
│   │   │   └── page.js         # New post form
│   │   ├── error.js            # Error handling
│   │   ├── loading.js          # Posts loading state
│   │   ├── layout.js           # Posts layout
│   │   └── page.js             # Posts list page
│   ├── about/
│   │   └── page.js             # About page
│   ├── layout.js               # Root layout
│   └── page.js                 # Home page
```

## Key Concepts

### 1. File-System Based Routing

- page.js - Creates route segment
- layout.js - Shared layouts
- loading.js - Loading UI
- error.js - Error handling
- `[postId]` - Dynamic routes

### 2. API Routes

- Supports HTTP methods: GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD
- Route handlers in api directory
- Response handling with proper status codes

### 3. Special Files

```markdown
app/
├── layout.js      # Root layout
├── page.js        # Home page
├── loading.js     # Loading UI
├── error.js       # Error boundary
└── not-found.js   # 404 page
```

### 4. Components

- Navigation with `next/link`
- Client-side components with 'use client'
- Server components (default)

## API Endpoints

```javascript
GET    /api/users          // Get all users
GET    /api/users?id=1     // Get single user
POST   /api/users          // Create user
PUT    /api/users          // Update user
PATCH  /api/users          // Partial update
DELETE /api/users?id=1     // Delete user
HEAD   /api/users          // Get headers
OPTIONS /api/users         // Get allowed methods
```

## Key Features

1. App Router implementation
2. Dynamic routing
3. Loading states
4. Error boundaries
5. API routes
6. Layouts and templates
7. Server and client components

## Technologies Used

- Next.js 13+
- React
- Tailwind CSS
- TypeScript (optional)

## Getting Started

```bash
npx create-next-app@latest ./
npm install
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Author

**[Chieng Sisovin](https://github.com/sisovin)**

## GitHub Integration Steps

1. **Initialize Git Repository:**

   ```sh
   git init
   ```

2. **Add Remote Repository:**

   ```sh
   git remote add origin https://github.com/sisovin/next_lesson03.git
   ```

3. **Commit and Push Changes:**

   ```sh
   git add .
   git commit -m "Initial commit the next_lesson03"
   git push -u origin main
   ```

## License

This project is open source and available under the MIT license.

