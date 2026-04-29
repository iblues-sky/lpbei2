# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Clone & Install Backend

```bash
cd backend
npm install
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**

```bash
# Make sure MongoDB is running locally
mongod
```

**Option B: MongoDB Atlas (Cloud)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Copy connection string

### Step 3: Create Backend .env

```bash
# backend/.env
MONGODB_URI=mongodb://localhost:27017/event-marketplace
JWT_SECRET=dev_secret_key_123
PORT=5000
NODE_ENV=development
```

### Step 4: Start Backend

```bash
npm run dev
# Backend running on http://localhost:5000
```

### Step 5: Install & Start Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend running on http://localhost:3000
```

## 📱 Test the App

### Create Test Account

1. Go to http://localhost:3000
2. Click "Signup"
3. Fill form:
   - First Name: John
   - Last Name: Doe
   - Email: john@test.com
   - Password: test123
   - Role: Creator
4. Click "Create Account"

### Test as Vendor

1. Signup with:
   - First Name: Jane
   - Last Name: Smith
   - Email: jane@test.com
   - Password: test123
   - Role: Vendor (choose this time)

### Create an Event

1. Login as creator
2. Click "My Events"
3. Click "Create Event"
4. Fill event details
5. Submit

### Create a Service

1. Login as vendor
2. Click "My Services"
3. Click "Add Service"
4. Fill service details
5. Submit

### Book a Service

1. Login as creator
2. Go to "Find Vendors"
3. Click on a service
4. Click "Send Booking Request"
5. Fill booking details
6. Submit

### Accept Booking

1. Login as vendor
2. Click "Booking Requests"
3. Find the request
4. Click "Accept"

## 🗂️ Project Structure

```
backend/
  - server.js (main entry point)
  - config/ (database config)
  - models/ (database schemas)
  - controllers/ (business logic)
  - routes/ (API endpoints)
  - middleware/ (auth, validation)

frontend/
  - src/main.jsx (entry point)
  - src/App.jsx (routing)
  - components/ (reusable components)
  - pages/ (page components)
  - layouts/ (layout components)
  - context/ (state management)
  - services/ (API calls)
  - hooks/ (custom hooks)
```

## 🔑 Key Features to Try

✅ **Authentication**

- Signup with different roles
- Login & logout
- Protected routes

✅ **Event Management**

- Create events
- Edit/delete events
- View all events

✅ **Service Marketplace**

- Browse vendors
- Filter by category
- View service details

✅ **Booking System**

- Send booking requests
- Accept/reject bookings
- Track booking status

✅ **Messaging**

- Send messages to vendors
- Chat history
- Conversation list

✅ **Reviews**

- Rate vendors
- Leave comments
- View reviews

## 🎨 UI/UX Features

- Modern glassmorphism design
- Responsive mobile layout
- Smooth animations
- Toast notifications
- Dark-friendly colors
- Professional typography

## 📚 API Endpoints

### Auth

```
POST /api/auth/signup
POST /api/auth/login
GET /api/auth/me
```

### Events

```
POST /api/events
GET /api/events
GET /api/events/:id
PUT /api/events/:id
DELETE /api/events/:id
```

### Services

```
POST /api/services
GET /api/services
GET /api/services/:id
PUT /api/services/:id
DELETE /api/services/:id
```

### Bookings

```
POST /api/bookings
GET /api/bookings/creator
GET /api/bookings/vendor
PUT /api/bookings/:id/accept
PUT /api/bookings/:id/reject
```

### Messages

```
POST /api/messages
GET /api/messages
GET /api/messages/conversations
```

### Reviews

```
POST /api/reviews
GET /api/reviews/user/:userId
PUT /api/reviews/:id
DELETE /api/reviews/:id
```

## 🐛 Common Issues & Solutions

### "Cannot connect to MongoDB"

- Make sure MongoDB is running
- Check MONGODB_URI in .env
- Verify connection string

### "Port 5000 already in use"

```bash
# Change PORT in backend/.env to 5001
# Or kill process using port 5000
# On Windows: netstat -ano | findstr :5000
# On Mac/Linux: lsof -i :5000
```

### "CORS Error"

- Backend is already configured for CORS
- Make sure frontend URL matches backend config
- Check browser console for exact error

### "Token not working"

- Make sure you're logged in
- Token is stored in localStorage
- Check browser DevTools -> Application -> LocalStorage

## 📖 Next Steps

1. **Add More Features**
   - Payment integration
   - Advanced search
   - Real-time notifications

2. **Improve UI**
   - Add dark mode
   - Improve mobile design
   - Add more animations

3. **Deploy**
   - Follow DEPLOYMENT.md
   - Set up production environment
   - Configure domain

4. **Monitor**
   - Set up error tracking
   - Add analytics
   - Monitor performance

## 🤝 Need Help?

- Check README.md for detailed documentation
- Review API documentation
- Check browser console for errors
- Check backend logs: `npm run dev`

## 🎉 You're Ready!

Your Event Management Marketplace is now running locally. Start exploring and building!

Happy coding! 🚀
