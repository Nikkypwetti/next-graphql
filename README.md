# Next.js + GraphQL User Management App

A hands-on full-stack learning project built with **Next.js, Apollo GraphQL and MongoDB/Mongoose**.

The project demonstrates how a Next.js frontend can communicate with a GraphQL API for user management operations.

## Project Overview

This application explores GraphQL architecture through a user management workflow.

Users can be:

- listed
- viewed individually
- created
- updated
- deleted through the GraphQL API

The application combines frontend routes, Apollo Client, an Apollo Server API endpoint and MongoDB persistence.

## Tech Stack

- Next.js
- React
- TypeScript
- Apollo Client
- Apollo Server
- GraphQL
- Mongoose
- MongoDB
- Tailwind CSS

## Architecture

    Browser
       │
       ▼
    Next.js UI
       │
       ▼
    Apollo Client
       │
       ▼
    /api/graphql
       │
       ▼
    Apollo Server
       │
       ▼
    GraphQL Resolvers
       │
       ▼
    Mongoose
       │
       ▼
    MongoDB

## GraphQL API

The GraphQL endpoint is implemented at:

`/api/graphql`

Apollo Server is integrated directly into the Next.js App Router and handles GraphQL GET and POST requests.

## User Queries

The schema supports retrieving all users:

    query {
      users {
        id
        name
        email
      }
    }

It also supports retrieving a single user:

    query {
      user(id: "USER_ID") {
        id
        name
        email
      }
    }

## User Mutations

### Create User

    mutation {
      createUser(
        name: "Example User"
        email: "example@example.com"
      ) {
        id
        name
        email
      }
    }

### Update User

    mutation {
      updateUser(
        id: "USER_ID"
        name: "Updated User"
        email: "updated@example.com"
      ) {
        id
        name
        email
      }
    }

### Delete User

    mutation {
      deleteUser(id: "USER_ID") {
        id
        name
        email
      }
    }

## Application Routes

The repository includes routes for:

    /
    /users
    /users/[id]
    /users/create
    /users/update/[id]

These routes cover the main user management flow.

## Data Layer

Users are stored in MongoDB through a Mongoose model.

The model includes:

- name
- email
- automatic created and updated timestamps

The email field is configured as unique and normalized to lowercase.

## Project Structure

    src/
    ├── app/
    │   ├── api/
    │   │   └── graphql/
    │   └── (LandingPage)/
    │       └── users/
    ├── components/
    │   └── provider/
    ├── lib/
    │   ├── apollo-client.ts
    │   └── connect.ts
    ├── model/
    │   └── user.model.ts
    └── schema/
        ├── resolver.ts
        └── typeDefs.tsx

## What I Practiced

This project helped me work with:

- GraphQL schemas
- queries and mutations
- Apollo Client
- Apollo Server
- resolver functions
- MongoDB connections
- Mongoose models
- dynamic Next.js routes
- CRUD application flows
- frontend-to-API data communication

## Project Status

**Learning / portfolio project.**

The repository demonstrates GraphQL and full-stack CRUD concepts rather than representing a production-ready application.

## Run Locally

Install dependencies:

`npm install`

Start the development server:

`npm run dev`

Then open:

`http://localhost:3000`

## Related Work

### Professional Portfolio

Operations, RevOps, CRM, Business Systems and technical projects:

https://nikkytechies-portfolio.vercel.app/

### Cloud & DevOps Engineering Labs

https://github.com/Nikkypwetti/devops-learning-journey

## Connect

- GitHub: https://github.com/Nikkypwetti
- LinkedIn: https://www.linkedin.com/in/ganiyu-basirat-308ab9403
- Portfolio: https://nikkytechies-portfolio.vercel.app/
