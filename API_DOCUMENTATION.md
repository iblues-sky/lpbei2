# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Signup

Create a new user account

**Endpoint:** `POST /auth/signup`

**Request Body:**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "creator",
  "phone": "+1234567890"
}
```

**Response:**

```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "creator",
    "profileImage": null
  }
}
```

### 2. Login

Authenticate user

**Endpoint:** `POST /auth/login`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "creator",
    "profileImage": null,
    "rating": 4.5
  }
}
```

### 3. Get Current User

Get authenticated user details

**Endpoint:** `GET /auth/me` ✅ Protected

**Response:**

```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "creator",
    "phone": "+1234567890",
    "bio": "Event planner",
    "rating": 4.5,
    "reviewCount": 10,
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "isVerified": true,
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

---

## User Endpoints

### 1. Get User Profile

Get user profile and reviews

**Endpoint:** `GET /users/:id`

**Response:**

```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "role": "vendor",
    "rating": 4.8,
    "reviewCount": 25,
    "bio": "Professional catering service"
  },
  "reviews": [
    {
      "id": "507f1f77bcf86cd799439012",
      "rating": 5,
      "comment": "Excellent service!",
      "reviewer": {
        "firstName": "John",
        "lastName": "Doe",
        "profileImage": "https://..."
      }
    }
  ]
}
```

### 2. Update Profile

Update user profile

**Endpoint:** `PUT /users/profile` ✅ Protected

**Request Body:**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "bio": "Event planning enthusiast",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "profileImage": "https://..."
}
```

**Response:**

```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Event planning enthusiast",
    "...": "..."
  }
}
```

---

## Event Endpoints

### 1. Create Event

Create a new event

**Endpoint:** `POST /events` ✅ Protected (Creator only)

**Request Body:**

```json
{
  "title": "John's Wedding",
  "description": "A beautiful wedding celebration",
  "eventType": "wedding",
  "date": "2024-06-15",
  "location": "Central Park, NYC",
  "city": "New York",
  "guestCount": 150,
  "budget": 50000,
  "images": ["https://..."],
  "requirements": ["Live band", "Catering", "Photography"]
}
```

**Response:**

```json
{
  "message": "Event created successfully",
  "event": {
    "id": "507f1f77bcf86cd799439013",
    "title": "John's Wedding",
    "eventType": "wedding",
    "date": "2024-06-15",
    "guestCount": 150,
    "budget": 50000,
    "status": "draft",
    "creator": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### 2. Get All Events

Get list of events with filters

**Endpoint:** `GET /events`

**Query Parameters:**

```
?eventType=wedding
?city=New York
?minBudget=10000
?maxBudget=100000
```

**Response:**

```json
{
  "events": [
    {
      "id": "507f1f77bcf86cd799439013",
      "title": "John's Wedding",
      "eventType": "wedding",
      "date": "2024-06-15",
      "guestCount": 150,
      "budget": 50000,
      "status": "published",
      "creator": {
        "firstName": "John",
        "lastName": "Doe",
        "rating": 4.5
      }
    }
  ]
}
```

### 3. Get Event Details

Get full event details

**Endpoint:** `GET /events/:id`

**Response:**

```json
{
  "event": {
    "id": "507f1f77bcf86cd799439013",
    "title": "John's Wedding",
    "description": "A beautiful wedding celebration",
    "eventType": "wedding",
    "date": "2024-06-15",
    "location": "Central Park, NYC",
    "guestCount": 150,
    "budget": 50000,
    "status": "published",
    "creator": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "rating": 4.5
    },
    "vendorsBooked": [
      {
        "service": {
          "title": "Premium Catering"
        },
        "vendor": {
          "firstName": "Jane",
          "lastName": "Smith",
          "rating": 4.8
        }
      }
    ],
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### 4. Update Event

Update event details

**Endpoint:** `PUT /events/:id` ✅ Protected

**Request Body:**

```json
{
  "title": "John & Jane's Wedding",
  "status": "published",
  "budget": 60000
}
```

### 5. Delete Event

Delete an event

**Endpoint:** `DELETE /events/:id` ✅ Protected

### 6. Get My Events

Get authenticated user's events

**Endpoint:** `GET /events/my-events` ✅ Protected

---

## Service Endpoints

### 1. Create Service

Add a new service

**Endpoint:** `POST /services` ✅ Protected (Vendor only)

**Request Body:**

```json
{
  "category": "catering",
  "title": "Premium Catering Service",
  "description": "Delicious catering for all occasions",
  "price": 2000,
  "pricePerUnit": "per 10 guests",
  "images": ["https://..."],
  "serviceArea": ["New York", "New Jersey"],
  "experience": 10,
  "highlights": ["Vegetarian options", "Free tastings"],
  "portfolio": ["https://..."],
  "availability": {
    "monday": true,
    "tuesday": true,
    "wednesday": true,
    "thursday": true,
    "friday": true,
    "saturday": true,
    "sunday": true
  }
}
```

**Response:**

```json
{
  "message": "Service created successfully",
  "service": {
    "id": "507f1f77bcf86cd799439014",
    "vendor": {
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "category": "catering",
    "title": "Premium Catering Service",
    "price": 2000,
    "rating": 0,
    "reviewCount": 0,
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### 2. Get Services

Get all services with filters

**Endpoint:** `GET /services`

**Query Parameters:**

```
?category=catering
?minPrice=1000
?maxPrice=5000
?city=New York
?rating=4
```

**Response:**

```json
{
  "services": [
    {
      "id": "507f1f77bcf86cd799439014",
      "category": "catering",
      "title": "Premium Catering Service",
      "price": 2000,
      "rating": 4.8,
      "reviewCount": 15,
      "vendor": {
        "firstName": "Jane",
        "lastName": "Smith",
        "rating": 4.8,
        "reviewCount": 25
      }
    }
  ]
}
```

### 3. Get Service Details

Get full service details

**Endpoint:** `GET /services/:id`

### 4. Update Service

Update service details

**Endpoint:** `PUT /services/:id` ✅ Protected

### 5. Delete Service

Delete a service

**Endpoint:** `DELETE /services/:id` ✅ Protected

### 6. Get My Services

Get vendor's services

**Endpoint:** `GET /services/my-services` ✅ Protected

---

## Booking Endpoints

### 1. Create Booking

Send a booking request

**Endpoint:** `POST /bookings` ✅ Protected

**Request Body:**

```json
{
  "eventId": "507f1f77bcf86cd799439013",
  "serviceId": "507f1f77bcf86cd799439014",
  "totalPrice": 5000,
  "bookingDate": "2024-05-01",
  "notes": "Need vegetarian options for 20 guests"
}
```

**Response:**

```json
{
  "message": "Booking created successfully",
  "booking": {
    "id": "507f1f77bcf86cd799439015",
    "event": {
      "title": "John's Wedding"
    },
    "service": {
      "title": "Premium Catering Service"
    },
    "status": "pending",
    "totalPrice": 5000,
    "creator": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "vendor": {
      "firstName": "Jane",
      "lastName": "Smith"
    }
  }
}
```

### 2. Get Creator Bookings

Get all bookings for event creator

**Endpoint:** `GET /bookings/creator` ✅ Protected

### 3. Get Vendor Bookings

Get all booking requests for vendor

**Endpoint:** `GET /bookings/vendor` ✅ Protected

### 4. Accept Booking

Accept a booking request

**Endpoint:** `PUT /bookings/:id/accept` ✅ Protected

### 5. Reject Booking

Reject a booking request

**Endpoint:** `PUT /bookings/:id/reject` ✅ Protected

**Request Body:**

```json
{
  "rejectionReason": "Not available on that date"
}
```

### 6. Complete Booking

Mark booking as completed

**Endpoint:** `PUT /bookings/:id/complete` ✅ Protected

---

## Review Endpoints

### 1. Create Review

Leave a review for a user

**Endpoint:** `POST /reviews` ✅ Protected

**Request Body:**

```json
{
  "bookingId": "507f1f77bcf86cd799439015",
  "rating": 5,
  "title": "Excellent Service",
  "comment": "Jane provided outstanding catering service!",
  "categories": {
    "quality": 5,
    "punctuality": 5,
    "communication": 4,
    "professionalism": 5
  },
  "images": ["https://..."],
  "isAnonymous": false
}
```

**Response:**

```json
{
  "message": "Review created successfully",
  "review": {
    "id": "507f1f77bcf86cd799439016",
    "rating": 5,
    "comment": "Jane provided outstanding catering service!",
    "reviewer": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-01-02T00:00:00Z"
  }
}
```

### 2. Get Reviews for User

Get all reviews for a specific user

**Endpoint:** `GET /reviews/user/:userId`

### 3. Update Review

Update a review

**Endpoint:** `PUT /reviews/:id` ✅ Protected

### 4. Delete Review

Delete a review

**Endpoint:** `DELETE /reviews/:id` ✅ Protected

---

## Message Endpoints

### 1. Send Message

Send a message to another user

**Endpoint:** `POST /messages` ✅ Protected

**Request Body:**

```json
{
  "recipientId": "507f1f77bcf86cd799439011",
  "message": "Hi Jane, can we discuss the catering menu?",
  "bookingId": "507f1f77bcf86cd799439015",
  "attachments": []
}
```

**Response:**

```json
{
  "message": "Message sent successfully",
  "data": {
    "id": "507f1f77bcf86cd799439017",
    "sender": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "recipient": {
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "message": "Hi Jane, can we discuss the catering menu?",
    "isRead": false,
    "createdAt": "2024-01-02T10:00:00Z"
  }
}
```

### 2. Get Messages

Get message history with a user

**Endpoint:** `GET /messages?recipientId=<userId>` ✅ Protected

### 3. Get Conversations

Get all conversations

**Endpoint:** `GET /messages/conversations` ✅ Protected

### 4. Mark as Read

Mark a message as read

**Endpoint:** `PUT /messages/:messageId/read` ✅ Protected

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

Error Response Format:

```json
{
  "message": "Error description"
}
```

---

## Rate Limiting

Currently no rate limiting. Implement as needed for production.

## Pagination

Not implemented yet. Implement as needed for large datasets.

## Filtering

Supported through query parameters on GET endpoints.

## Sorting

Default sorting by creation date (descending).

---

## Testing

Use Postman, Insomnia, or cURL to test endpoints.

Example with cURL:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

---

## Versioning

Current version: v1 (not implemented in URL)
