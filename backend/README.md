# School Management Backend

## Stack

- Node.js
- Express
- MongoDB with Mongoose

## Features

- Centralized site-content API backed by a single `SiteContent` document
- Content endpoints for academics, facilities, highlights, events, and testimonials without changing the frontend flow
- Admissions enquiry submission with validation
- Security middleware with `helmet`, `cors`, rate limiting, and request logging
- Seed script to populate the database with starter school data

## Database Design

The backend now uses two active MongoDB collections:

- `sitecontents`: one consolidated document for branding, hero, about, footer, academics, facilities, highlights, events, and testimonials
- `enquiries`: one document per admission enquiry submission

This keeps the frontend API shape the same while reducing database complexity.

## Setup

1. Copy `.env.example` to `.env`
2. Update `MONGODB_URI` if needed
3. Install dependencies:

```bash
npm install
```

4. Seed the database:

```bash
npm run seed
```

5. Start the server:

```bash
npm run dev
```

For environments where `nodemon` is restricted, you can run:

```bash
npm start
```

## API Routes

- `GET /api/health`
- `GET /api/content`
- `GET /api/content/:key`
- `GET /api/academics`
- `GET /api/facilities`
- `GET /api/highlights`
- `GET /api/testimonials`
- `GET /api/enquiries`
- `POST /api/enquiries`

## Example Enquiry Payload

```json
{
  "parentName": "Asha Verma",
  "email": "asha@example.com",
  "phone": "9876543210",
  "studentName": "Riya Verma",
  "grade": "Grade 3",
  "message": "Please share admission details and fee structure."
}
```
