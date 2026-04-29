# Development Guide

## Project Overview

EventHub is a 2-sided marketplace for event management, connecting event creators with service vendors.

## Architecture

### Frontend Architecture

- **Framework**: React 18 with Vite
- **State Management**: Context API
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Icons**: Lucide React

### Backend Architecture

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT + bcrypt
- **Validation**: Express Validator

## Development Workflow

### 1. Feature Development

#### Backend

1. Create database model/schema
2. Create controller with business logic
3. Create routes with proper middleware
4. Test with Postman/Insomnia

#### Frontend

1. Create component/page
2. Create service API function
3. Integrate with context if needed
4. Add error handling and notifications

### 2. Code Standards

#### Backend

```javascript
// Use ES modules
import express from "express";

// Controller example
export const getUser = async (req, res) => {
  try {
    // Validate input
    // Call database
    // Return response
    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

#### Frontend

```javascript
// Use functional components
import { useState, useEffect } from "react";

const Component = () => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects
  }, []);

  return <div>{state}</div>;
};

export default Component;
```

### 3. Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "feat: add feature description"

# Push to remote
git push origin feature/feature-name

# Create Pull Request
```

### 4. Testing

#### Manual Testing

1. Start both servers
2. Test in browser
3. Check console for errors
4. Verify API responses

#### Automated Testing (To be added)

```bash
npm test
```

## Common Development Tasks

### Adding a New Feature

#### 1. Database Model

```javascript
// backend/models/NewModel.js
import mongoose from "mongoose";

const schema = new mongoose.Schema({
  field: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("NewModel", schema);
```

#### 2. Controller

```javascript
// backend/controllers/newController.js
import NewModel from "../models/NewModel.js";

export const create = async (req, res) => {
  try {
    const item = new NewModel(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

#### 3. Routes

```javascript
// backend/routes/newRoutes.js
import express from "express";
import * as newController from "../controllers/newController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, newController.create);

export default router;
```

#### 4. API Service

```javascript
// frontend/src/services/api.js
export const newAPI = {
  create: (data) => api.post("/new", data),
  getAll: () => api.get("/new"),
};
```

#### 5. Component/Page

```javascript
// frontend/src/pages/NewPage.jsx
import { useState, useEffect } from "react";
import { newAPI } from "../services/api";
import Card from "../components/Card";
import Button from "../components/Button";

const NewPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await newAPI.getAll();
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>New Feature</h1>
      {/* Component content */}
    </div>
  );
};

export default NewPage;
```

### Adding Authentication to a Route

Backend:

```javascript
import { authMiddleware, authorizeRole } from "../middleware/auth.js";

router.post("/create", authMiddleware, authorizeRole(["creator"]), controller);
```

Frontend:

```javascript
import { useAuth } from "../hooks/useAuth";

const Component = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <div>Content</div>;
};
```

### Adding Form Validation

Frontend:

```javascript
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!email) newErrors.email = "Email is required";
  if (password.length < 6) newErrors.password = "Password must be 6+ chars";
  return newErrors;
};

const handleSubmit = (e) => {
  e.preventDefault();
  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }
  // Proceed with submission
};
```

### Adding Error Handling

Backend:

```javascript
try {
  // Logic
} catch (error) {
  console.error("Error:", error);
  res.status(500).json({ message: "Internal server error" });
}
```

Frontend:

```javascript
try {
  const response = await API.call();
  addNotification("Success!", "success");
} catch (error) {
  const message = error.response?.data?.message || "An error occurred";
  addNotification(message, "error");
}
```

## Debugging

### Browser DevTools

- Console: Check for JavaScript errors
- Network: Monitor API calls
- Application: Check LocalStorage for token
- Elements: Inspect HTML structure

### Backend Logging

```javascript
console.log("Debug info:", variable);
console.error("Error:", error);
```

### MongoDB Compass

- Inspect database documents
- Test queries
- View collections

## Performance Optimization

### Frontend

1. Use React.memo for expensive components
2. Lazy load routes
3. Optimize images
4. Use Skeleton loaders for async data

### Backend

1. Index frequently queried fields
2. Use pagination for large datasets
3. Cache frequently accessed data
4. Optimize database queries

## Security Best Practices

### Passwords

- Never log passwords
- Use bcrypt for hashing
- Require strong passwords

### Tokens

- Store in httpOnly cookies (production)
- Set expiration time
- Refresh token rotation

### API

- Validate all inputs
- Use HTTPS
- Rate limit requests
- Implement CORS properly

### Database

- Never expose credentials
- Use environment variables
- Encrypt sensitive data

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb://localhost:27017/event-marketplace
JWT_SECRET=dev_secret_key
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)

```
VITE_API_URL=http://localhost:5000/api
```

## Useful Commands

### Backend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Install new package
npm install package-name

# Remove package
npm uninstall package-name
```

### Frontend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Port Already in Use

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Issues

- Check if MongoDB is running
- Verify connection string
- Check username/password
- Ensure network access (if using Atlas)

### CORS Errors

- Check backend CORS configuration
- Verify frontend URL matches
- Check browser console for details

### Token Errors

- Clear localStorage
- Login again
- Check token expiration

### Module Not Found

- Run `npm install` to ensure all dependencies are installed
- Check import paths
- Clear node_modules and reinstall if needed

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Axios Documentation](https://axios-http.com/docs)

## Next Steps

1. Implement payment gateway
2. Add real-time notifications
3. Set up admin dashboard
4. Add advanced search/filters
5. Implement analytics
6. Add mobile app
7. Implement video calls
8. Add subscription plans
