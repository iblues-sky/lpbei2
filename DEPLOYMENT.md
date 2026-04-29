# EventHub Deployment Guide

## Development Environment

### Prerequisites

- Node.js v16+
- MongoDB 4.4+
- npm 8+

### Local Development Setup

#### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# MONGODB_URI=mongodb://localhost:27017/event-marketplace
# JWT_SECRET=your_secret_key_here
# PORT=5000
# NODE_ENV=development

# Start development server
npm run dev
```

#### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Production Deployment

### Backend Deployment (Heroku)

1. Install Heroku CLI

```bash
npm install -g heroku
```

2. Create Heroku app

```bash
heroku create your-app-name
```

3. Set environment variables

```bash
heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-marketplace
heroku config:set JWT_SECRET=your_production_secret
heroku config:set NODE_ENV=production
```

4. Deploy

```bash
git push heroku main
```

### Frontend Deployment (Vercel)

1. Install Vercel CLI

```bash
npm install -g vercel
```

2. Deploy

```bash
cd frontend
vercel
```

3. Set environment variables in Vercel dashboard

```
VITE_API_URL=https://your-backend.herokuapp.com/api
```

### Database Setup (MongoDB Atlas)

1. Create account at mongodb.com
2. Create cluster
3. Create database user
4. Get connection string
5. Update .env files with MongoDB Atlas connection string

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/event-marketplace
JWT_SECRET=your_very_secure_secret_key_change_in_production
PORT=5000
NODE_ENV=production
```

### Frontend (.env.local)

```
VITE_API_URL=https://your-backend-domain.com/api
```

## Monitoring & Maintenance

### Logs

```bash
# Backend logs
heroku logs --tail

# Frontend logs
View in Vercel dashboard
```

### Database Backups

Set up automated backups in MongoDB Atlas

### Performance Monitoring

- Use New Relic or Datadog for backend monitoring
- Use Sentry for error tracking
- Use Google Analytics for frontend analytics

## Security Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Enable HTTPS on all endpoints
- [ ] Set up CORS properly (restrict origins)
- [ ] Enable rate limiting
- [ ] Set up database authentication
- [ ] Enable database encryption
- [ ] Set up firewall rules
- [ ] Enable API versioning
- [ ] Set up API key authentication
- [ ] Enable logging and monitoring

## Scaling Considerations

1. **Database Scaling**
   - Use MongoDB sharding
   - Set up read replicas
   - Enable caching with Redis

2. **Backend Scaling**
   - Use load balancing
   - Deploy multiple instances
   - Use auto-scaling groups

3. **Frontend Optimization**
   - Use CDN for assets
   - Enable image optimization
   - Use caching headers

## Maintenance Tasks

### Weekly

- Review error logs
- Check database performance
- Monitor API response times

### Monthly

- Update dependencies
- Run security audits
- Review user feedback

### Quarterly

- Perform load testing
- Update documentation
- Plan feature releases

## Backup Strategy

1. Database backups (daily)
2. Code backups (GitHub)
3. User data exports (monthly)
4. Configuration backups (on changes)

## Disaster Recovery

1. Maintain database backups
2. Document recovery procedures
3. Test recovery regularly
4. Have rollback plans

## SSL/TLS Certificates

- Use Let's Encrypt (free)
- Auto-renew certificates
- Update every 90 days

## Additional Resources

- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/administration/best-practices/)
- [React Best Practices](https://reactjs.org/docs/thinking-in-react.html)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
