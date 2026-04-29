# Event Management Marketplace

A complete production-quality 2-sided event management marketplace built with React, Node.js, and MongoDB.

## Features

### Event Creators

- Create and manage events (weddings, birthdays, parties, etc.)
- Search and compare vendors by category, price, and ratings
- Send booking requests to vendors
- Track booking status in real-time
- Chat with vendors
- Leave reviews and ratings

### Service Vendors

- List and manage services (catering, decoration, photography, etc.)
- View and respond to booking requests
- Accept or reject bookings
- Chat with customers
- Manage ratings and reviews
- Track earnings and bookings

## Tech Stack

### Backend

- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt for password hashing

### Frontend

- React.js (Vite)
- Tailwind CSS
- React Router
- Axios
- Context API
- Lucide Icons

## Project Structure

```
GanduProject/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── eventController.js
│   │   ├── serviceController.js
│   │   ├── bookingController.js
│   │   ├── reviewController.js
│   │   └── messageController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Service.js
│   │   ├── Booking.js
│   │   ├── Review.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── messageRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── FormComponents.jsx
│   │   │   ├── Rating.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── EventsPage.jsx
│   │   │   ├── ServicesPage.jsx
│   │   │   ├── BookingsPage.jsx
│   │   │   ├── MessagesPage.jsx
│   │   │   ├── VendorsPage.jsx
│   │   │   └── VendorDetailPage.jsx
│   │   ├── layouts/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── PublicLayout.jsx
│   │   │   └── DashboardLayout.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── NotificationContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useNotification.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:

```
MONGODB_URI=mongodb://localhost:27017/event-marketplace
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

5. Start the server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Events

- `POST /api/events` - Create event
- `GET /api/events` - List all events
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `GET /api/events/my-events` - Get user's events

### Services

- `POST /api/services` - Create service
- `GET /api/services` - List services
- `GET /api/services/:id` - Get service details
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service
- `GET /api/services/my-services` - Get vendor's services

### Bookings

- `POST /api/bookings` - Create booking
- `GET /api/bookings/creator` - Get creator's bookings
- `GET /api/bookings/vendor` - Get vendor's bookings
- `PUT /api/bookings/:id/accept` - Accept booking
- `PUT /api/bookings/:id/reject` - Reject booking
- `PUT /api/bookings/:id/complete` - Complete booking

### Reviews

- `POST /api/reviews` - Create review
- `GET /api/reviews/user/:userId` - Get reviews for user
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Messages

- `POST /api/messages` - Send message
- `GET /api/messages` - Get messages with user
- `GET /api/messages/conversations` - Get all conversations
- `PUT /api/messages/:messageId/read` - Mark message as read

## Key Features

### User Authentication

- JWT-based authentication
- Secure password hashing with bcrypt
- Role-based access control (creator/vendor)
- Protected routes

### Event Management

- Full CRUD operations for events
- Event filtering and search
- Real-time booking status updates

### Service Marketplace

- Browse services by category
- Filter by price and ratings
- Vendor profiles with reviews
- Service booking system

### Booking System

- Create booking requests
- Accept/reject bookings
- Booking status tracking
- Complete bookings

### Messaging System

- Real-time chat interface
- Conversation management
- Message history
- Unread message count

### Review System

- Rate vendors and services
- Detailed review with categories
- Average rating calculation
- Review management

## UI/UX Features

- Modern glassmorphism design
- Smooth animations and transitions
- Responsive design (mobile, tablet, desktop)
- Dark mode compatible
- Skeleton loaders for better UX
- Toast notifications
- Modal dialogs
- Form validation
- Empty state screens

## Database Models

### User

- Personal information
- Authentication details
- Role (creator/vendor)
- Profile information
- Ratings and reviews

### Event

- Event details
- Date and location
- Budget information
- Vendors booked
- Status tracking

### Service

- Service details
- Pricing
- Category
- Vendor information
- Availability
- Portfolio

### Booking

- Event and service links
- Pricing
- Status tracking
- Payment information
- Notes and requirements

### Review

- Ratings and comments
- Category-based ratings
- Reviewer anonymity option
- Images

### Message

- Sender and recipient
- Message content
- Read status
- Attachments

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS enabled
- Input validation
- Error handling

## Performance Optimizations

- Lazy loading
- Code splitting
- Image optimization
- Skeleton loaders
- Caching strategies

## Future Enhancements

- Payment gateway integration (Stripe/Razorpay)
- Real-time notifications with Socket.io
- Advanced filtering and search
- Admin dashboard
- Analytics and reporting
- Vendor verification system
- Dispute resolution
- Commission management

## Contributing

Feel free to fork this project and submit pull requests.

## License

MIT License

## Support

For support, email support@eventhub.com or open an issue on GitHub.
