# Troubleshooting Guide

## Common Issues & Solutions

### Backend Issues

#### 1. MongoDB Connection Failed

**Error:** "MongooseServerSelectionError" or "connection refused"

**Solutions:**

```bash
# Check if MongoDB is running
mongod

# Try local connection string
MONGODB_URI=mongodb://localhost:27017/event-marketplace

# Or use MongoDB Atlas
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/event-marketplace

# Verify connection
mongo
use event-marketplace
db.stats()
```

#### 2. Port Already in Use

**Error:** "EADDRINUSE: address already in use :::5000"

**Solutions:**

```bash
# Windows - Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux - Find and kill process
lsof -i :5000
kill -9 <PID>

# Or change port in .env
PORT=5001
```

#### 3. JWT Token Errors

**Error:** "Invalid token" or "Token expired"

**Solutions:**

```javascript
// Verify JWT_SECRET is set in .env
JWT_SECRET = your_secret_key;

// Increase token expiration
// In authController.js
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "30d" });

// Clear token and login again from client
localStorage.removeItem("token");
```

#### 4. CORS Errors

**Error:** "Access to XMLHttpRequest blocked by CORS policy"

**Solutions:**

```javascript
// In server.js
const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// Or use environment variable
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
  }),
);
```

#### 5. Module Not Found

**Error:** "Cannot find module 'express'"

**Solutions:**

```bash
# Install all dependencies
npm install

# Or install specific package
npm install express

# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 6. Database Query Errors

**Error:** "Cannot read property '\_id' of null"

**Solutions:**

```javascript
// Check if document exists before accessing
const user = await User.findById(id);
if (!user) {
  return res.status(404).json({ message: "User not found" });
}

// Verify ObjectId format
const mongoose = require("mongoose");
if (!mongoose.Types.ObjectId.isValid(id)) {
  return res.status(400).json({ message: "Invalid ID format" });
}
```

---

### Frontend Issues

#### 1. Blank Page / Nothing Renders

**Error:** Page is completely blank

**Solutions:**

```bash
# Check browser console for errors
# Open DevTools: F12 or Cmd+Option+I

# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# Check if main.jsx and App.jsx exist
ls src/main.jsx
ls src/App.jsx

# Restart dev server
npm run dev

# Check HTML file
cat index.html
```

#### 2. CORS Errors

**Error:** "Access to XMLHttpRequest blocked by CORS policy"

**Solutions:**

```javascript
// In api.js, make sure baseURL matches backend
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Or use environment variable
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api";
```

#### 3. 404 Not Found

**Error:** "404 Not Found" when accessing route

**Solutions:**

```javascript
// Check App.jsx routing
<Route path="/events" element={<EventsPage />} />

// Make sure page exists
ls src/pages/EventsPage.jsx

// Check import paths
import EventsPage from '../pages/EventsPage.jsx';
```

#### 4. Token Not Persisting

**Error:** Logged out after page refresh

**Solutions:**

```javascript
// In AuthContext.jsx, initialize with localStorage
const [token, setToken] = useState(localStorage.getItem("token"));

// Call getCurrentUser on app load
useEffect(() => {
  getCurrentUser();
}, []);

// Check localStorage
localStorage.getItem("token");
localStorage.setItem("token", token);
```

#### 5. Styles Not Applying

**Error:** Tailwind CSS classes not working

**Solutions:**

```bash
# Check if Tailwind CSS is installed
npm ls tailwindcss

# Verify tailwind.config.js has correct paths
content: [
  "./index.html",
  "./src/**/*.{js,jsx}"
]

# Rebuild CSS
npm run dev

# Check if index.css imports Tailwind
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 6. API Calls Failing

**Error:** "Failed to fetch" or network errors

**Solutions:**

```javascript
// Check backend is running
//localhost:5000/api/health

// Verify URL is correct
http: console.log(import.meta.env.VITE_API_URL);

// Check network tab in DevTools
// Look for failed requests

// Add error handling
try {
  const response = await api.get("/endpoint");
} catch (error) {
  console.error("API Error:", error.response?.data);
}
```

#### 7. State Not Updating

**Error:** State changes but component doesn't re-render

**Solutions:**

```javascript
// Use state setter correctly
const [items, setItems] = useState([]);

// Create new array, don't mutate
setItems([...items, newItem]);

// Or use functional update
setItems((prev) => [...prev, newItem]);

// Don't do this (mutation)
items.push(newItem); // ❌

// Check useEffect dependencies
useEffect(() => {
  // Effect code
}, [dependency]); // Include all dependencies
```

---

### Common Error Messages

#### "SyntaxError: Unexpected token"

- Check file syntax
- Verify imports/exports
- Look at line number in error

#### "TypeError: Cannot read property 'xxx'"

- Object/variable is null or undefined
- Add null checks before accessing properties

#### "Warning: React does not recognize the `xxx` prop"

- Remove invalid props from HTML elements
- Use valid HTML attribute names

#### "Module not found"

- Check file path
- Verify file exists
- Clear node_modules and reinstall

---

### Performance Issues

#### Slow API Requests

```javascript
// Add loading state
const [loading, setLoading] = useState(false);

// Check network in DevTools
// Look for slow requests

// Add timeout handling
api.defaults.timeout = 10000;
```

#### High Memory Usage

```bash
# Check Node process
node --max-old-space-size=4096 server.js

# Profile memory
node --inspect server.js
```

#### Slow Frontend

- Check React DevTools for unnecessary re-renders
- Use React.memo for expensive components
- Optimize images
- Use Skeleton loaders

---

### Database Issues

#### Duplicate Key Error

**Error:** "E11000 duplicate key error"

```javascript
// Remove duplicate indexes
db.users.dropIndex("email_1");

// Or create unique index
db.users.createIndex({ email: 1 }, { unique: true });
```

#### Large Database Size

```bash
# Check size
db.stats();

# Archive old data
db.bookings.deleteMany({ createdAt: { $lt: new Date('2023-01-01') } });

# Compact database
db.runCommand({ compact: 'collectionName' });
```

---

### Browser-Specific Issues

#### Firefox Differences

- Check if localStorage is enabled
- Verify CORS settings
- Test with Chrome DevTools

#### Safari Issues

- Check console for specific errors
- Verify localStorage access
- Test in private mode

#### Mobile Browser Issues

- Check viewport meta tag
- Test responsive design
- Check touch event handling

---

### Quick Debug Checklist

- [ ] Backend running on port 5000?
- [ ] Frontend running on port 3000?
- [ ] MongoDB running and accessible?
- [ ] .env files created with correct values?
- [ ] All dependencies installed?
- [ ] No port conflicts?
- [ ] Browser console clear of errors?
- [ ] Network requests successful?
- [ ] Token valid and not expired?
- [ ] Database has required collections?

---

### Getting Help

1. **Check the logs:**
   - Backend terminal: Look for error messages
   - Browser console: F12 → Console tab
   - Network tab: Check API responses

2. **Search error message:**
   - Copy exact error message
   - Search on Google
   - Check Stack Overflow

3. **Review documentation:**
   - README.md
   - API_DOCUMENTATION.md
   - DEVELOPMENT.md

4. **Try these steps:**
   - Restart both servers
   - Clear browser cache
   - Clear localStorage
   - Reinstall dependencies
   - Reset database

---

### Report an Issue

When reporting issues, provide:

1. Error message (exact text)
2. Stack trace
3. What you were doing
4. Screenshots if applicable
5. Backend logs
6. Browser console logs
7. Steps to reproduce

---

## Performance Optimization Tips

### Backend

- Index frequently queried fields
- Limit response data
- Use pagination
- Cache responses
- Optimize queries

### Frontend

- Lazy load routes
- Use code splitting
- Optimize images
- Minimize re-renders
- Cache API responses

### Database

- Regular backups
- Index optimization
- Archive old data
- Monitor performance

---

## Security Checklist

- [ ] JWT_SECRET is strong
- [ ] Passwords are hashed
- [ ] CORS properly configured
- [ ] Input validation on backend
- [ ] SQL injection protection
- [ ] Rate limiting enabled
- [ ] HTTPS in production
- [ ] Sensitive data not logged

---

Happy debugging! 🐛
