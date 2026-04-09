# Docker Setup Guide

Complete Docker setup for production-ready deployment with PostgreSQL, Redis, and Next.js application orchestrated together.

## 📦 What's Included

- **Dockerfile**: Multi-stage build optimized for Alpine Linux (smaller images, faster deployment)
- **docker-compose.yml**: Orchestrates PostgreSQL, Redis, and Next.js
- **Health checks**: Automatic service health monitoring and readiness checks
- **Data persistence**: Docker volumes for database and cache data
- **Networking**: Internal Docker network for secure service communication
- **Security**: Non-root user execution, environment variable isolation

## 🚀 Quick Start

### Prerequisites
- Docker Desktop (v4.10+) - Download: https://www.docker.com/products/docker-desktop
- Stripe account for payment keys - https://stripe.com/docs/keys

### Step 1: Install Docker
```bash
# Download and install Docker Desktop
# https://www.docker.com/products/docker-desktop

# Verify installation
docker --version
docker-compose --version
```

### Step 2: Configure Environment
```bash
# Copy the Docker environment file
cp .env.docker .env.local
```

### Step 3: Add Stripe Keys
Edit `.env.local` and add your Stripe keys:
```
STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_SECRET_HERE
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
```

Get your keys from: https://dashboard.stripe.com/apikeys

### Step 4: Start Services
```bash
# Windows
docker-compose up -d

# Or use the npm script
npm run docker:up
```

### Step 5: Verify Services
```bash
# Check service status
npm run docker:ps

# View logs
npm run docker:logs

# Access the app
# Open: http://localhost:3000
```

## 📋 Available Commands

```bash
# Start all services in background
npm run docker:up

# Stop all services
npm run docker:down

# View logs in real-time
npm run docker:logs

# Check service status
npm run docker:ps

# Reset everything (delete data and restart)
npm run docker:reset

# Build Docker image
npm run docker:build
```

## 🐳 Service Details

### PostgreSQL Database
- **Image**: postgres:16-alpine
- **Container**: ecommerce-db
- **Port**: 5432
- **User**: postgres
- **Password**: postgres
- **Database**: ecommerce
- **Data**: Persists in `postgres_data` volume

### Redis Cache
- **Image**: redis:7-alpine
- **Container**: ecommerce-redis
- **Port**: 6379
- **Data**: Persists in `redis_data` volume
- **Purpose**: Cart storage, session management

### Next.js Application
- **Image**: Built from Dockerfile
- **Container**: ecommerce-app
- **Port**: 3000
- **Environment**: Uses all services above
- **Initialization**: Auto-runs Prisma migrations and seeding

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID 12345 /F

# Then restart Docker
npm run docker:up
```

### Database Connection Failed
```bash
# Check database logs
docker logs ecommerce-db

# Verify database is running
docker-compose ps

# Restart database
docker-compose restart postgres
```

### Redis Connection Failed
```bash
# Check Redis logs
docker logs ecommerce-redis

# Verify Redis is running
docker-compose ps

# Restart Redis
docker-compose restart redis
```

### Prisma Migration Issues
```bash
# Reset database (will delete all data!)
npm run docker:reset

# Or manually run migrations
docker-compose exec app npx prisma migrate deploy
```

### Containers Won't Start
```bash
# Remove all stopped containers
docker-compose down -v

# Rebuild images
docker-compose build --no-cache

# Start fresh
docker-compose up -d
```

## 🔑 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| DATABASE_URL | postgresql://postgres:postgres@postgres:5432/ecommerce?schema=public | PostgreSQL connection string |
| REDIS_URL | redis://:@redis:6379 | Redis connection string |
| STRIPE_SECRET_KEY | - | **Required**: Stripe secret key |
| STRIPE_WEBHOOK_SECRET | - | **Required**: Stripe webhook secret |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | - | **Required**: Stripe publishable key |
| APP_URL | http://localhost:3000 | Application URL |
| JWT_SECRET | dev-secret-change-in-production | JWT signing secret |
| ADMIN_EMAIL | admin@example.com | Default admin email |
| ADMIN_PASSWORD | Admin123! | Default admin password |
| NODE_ENV | development | Environment mode |

## 📊 Monitoring

### View Service Status
```bash
npm run docker:ps
```

### View Real-Time Logs
```bash
# All services
npm run docker:logs

# Specific service
docker-compose logs -f app
docker-compose logs -f postgres
docker-compose logs -f redis
```

### Access Services Directly
```bash
# PostgreSQL
psql -h localhost -U postgres -d ecommerce

# Redis
redis-cli -h localhost
```

## 🛑 Stopping Services

```bash
# Stop all services (keeps data)
npm run docker:down

# Stop and remove all data (WARNING: deletes everything)
docker-compose down -v
```

## 📖 Additional Resources

- Docker Documentation: https://docs.docker.com/
- Docker Compose: https://docs.docker.com/compose/
- PostgreSQL: https://www.postgresql.org/docs/
- Redis: https://redis.io/documentation
- Next.js: https://nextjs.org/docs

## ✅ Verification Checklist

- [ ] Docker Desktop installed and running
- [ ] Port 3000 is available
- [ ] `.env.local` has Stripe keys configured
- [ ] All containers show "Up" status (`npm run docker:ps`)
- [ ] App is accessible at http://localhost:3000
- [ ] Can login with admin credentials
- [ ] Can add items to cart
- [ ] Database shows data (`npm run docker:logs`)

## 🎯 Next Steps

1. **Customize Admin Credentials**: Change `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`
2. **Configure Stripe**: Add your Stripe API keys
3. **Database**: Customize initial seed data in `prisma/seed.ts`
4. **Styling**: Modify Tailwind CSS in `tailwind.config.js`
5. **Production Deploy**: See deployment guides in documentation

---

**Questions or issues?** Check the logs first:
```bash
npm run docker:logs
```
- Default credentials: admin@example.com / Admin123!

7. **Stop services**
```bash
docker-compose down
```

### Option 2: Run with npm Scripts (Easier)

```bash
# Start everything
npm run docker:up

# View logs
npm run docker:logs

# Check status
npm run docker:ps

# Stop everything
npm run docker:down

# Reset (clean volumes and restart)
npm run docker:reset
```

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Docker Network (bridge)             │
├────────────┬──────────────┬────────────────┤
│            │              │                │
│  Next.js   │  PostgreSQL  │     Redis      │
│  (port     │  (port       │   (port        │
│   3000)    │   5432)      │    6379)       │
│            │              │                │
└────────────┴──────────────┴────────────────┘

All 3 services communicate internally via Docker network
Ports exposed: 3000 (app), 5432 (DB), 6379 (cache)
```

## 📋 Service Details

### PostgreSQL (ecommerce-db)
- **Image**: postgres:16-alpine
- **Port**: 5432
- **Database**: ecommerce
- **User**: postgres
- **Password**: postgres
- **Volume**: postgres_data (persists between restarts)
- **Health Check**: Runs `pg_isready` every 10s

### Redis (ecommerce-redis)
- **Image**: redis:7-alpine
- **Port**: 6379
- **Volume**: redis_data (persists between restarts)
- **Health Check**: Runs `redis-cli ping` every 10s

### Next.js App (ecommerce-app)
- **Port**: 3000
- **Environment**: production
- **Auto-run**: Migrations & seed on startup
- **Health Check**: HTTP GET to http://localhost:3000 every 30s

## 🔧 Configuration

### Environment Variables (in .env.local)

```env
# Database (auto-configured for Docker)
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/ecommerce?schema=public

# Redis (auto-configured for Docker)
UPSTASH_REDIS_REST_URL=http://redis:6379
UPSTASH_REDIS_REST_TOKEN=

# Required: Get from Stripe Dashboard
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# App
APP_URL=http://localhost:3000
JWT_SECRET=your-secret-key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin123!
```

## 📊 Common Commands

```bash
# View all services
docker-compose ps

# View app logs
docker-compose logs -f app

# View database logs
docker-compose logs -f postgres

# View cache logs
docker-compose logs -f redis

# Execute command in app container
docker-compose exec app npm run prisma:generate

# Execute command in database
docker-compose exec postgres psql -U postgres -d ecommerce

# Rebuild app image
docker-compose build app

# Restart specific service
docker-compose restart app

# Remove everything (data volumes too)
docker-compose down -v
```

## 🗄️ Database Management

### Connect to PostgreSQL

```bash
# Via Docker
docker-compose exec postgres psql -U postgres -d ecommerce

# Or use GUI: pgAdmin
# Add connection: localhost:5432
```

### View Database

```bash
# Inside psql
\dt                    # List all tables
\d "Order"             # Show Order table structure
SELECT * FROM "User";  # Query users
```

### Backup Database

```bash
docker-compose exec postgres pg_dump -U postgres ecommerce > backup.sql
```

### Restore Database

```bash
docker-compose exec -T postgres psql -U postgres ecommerce < backup.sql
```

## 🐛 Troubleshooting

### App won't start: "Can't reach database server"
```bash
# Check if services are running
docker-compose ps

# Restart services
docker-compose restart postgres app

# View app logs
docker-compose logs -f app
```

### Port already in use (3000, 5432, 6379)
```bash
# Change in docker-compose.yml
# For example: "8000:3000" instead of "3000:3000"
```

### Lost data after down
```bash
# Volumes are persistent by default
# If you did docker-compose down -v, data is lost
# Use: docker-compose down (without -v) to keep data
```

### Need to reset everything
```bash
docker-compose down -v      # Remove all containers & volumes
docker-compose up -d        # Start fresh
npm run docker:logs         # Watch setup
```

## 🔒 Production Considerations

### Before deploying to production:

1. **Change passwords**
   - DATABASE: Change postgres password
   - JWT_SECRET: Generate strong secret
   - ADMIN_PASSWORD: Change admin password

2. **Use environment secrets**
   - Stripe keys (never commit)
   - JWT secret
   - Database credentials

3. **Use external database**
   - Replace local PostgreSQL with managed service
   - Examples: AWS RDS, Azure Database, Heroku Postgres

4. **Use managed Redis**
   - Replace local Redis with Upstash or AWS ElastiCache
   - Better for production loads

5. **Enable HTTPS**
   - Use reverse proxy (nginx, Caddy)
   - SSL certificates (Let's Encrypt)

6. **Scale horizontally**
   - Run multiple app containers
   - Use load balancer

## 📥 Pulling Pre-built Images

Instead of building locally, you can pull pre-built images:

```bash
# For PostgreSQL and Redis
# Already pulled from Docker Hub automatically

# To push your app image to registry
docker tag ecommerce-app:latest myregistry/ecommerce-app:latest
docker push myregistry/ecommerce-app:latest
```

## 📝 Dockerfile Breakdown

### Build Stage
1. Uses Node 20 Alpine (lightweight)
2. Installs dependencies
3. Generates Prisma client
4. Builds Next.js app

### Runtime Stage
1. Copies production dependencies only
2. Copies built application
3. Creates non-root user (security)
4. Adds health check
5. Runs `npm start`

Result: ~200MB image (very efficient)

## 🚢 Deployment Options

### AWS ECS
```bash
docker build -t ecommerce-app .
aws ecr create-repository --repository-name ecommerce-app
docker tag ecommerce-app:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/ecommerce-app:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/ecommerce-app:latest
```

### Heroku
```bash
heroku create ecommerce-app
heroku container:push web
heroku container:release web
```

### Google Cloud Run
```bash
gcloud builds submit --tag gcr.io/PROJECT-ID/ecommerce-app
gcloud run deploy ecommerce-app \
  --image gcr.io/PROJECT-ID/ecommerce-app \
  --platform managed \
  --region us-central1
```

### DigitalOcean App Platform
```bash
doctl apps create --spec app.yaml
```

## 📚 References

- Docker: https://docs.docker.com
- Docker Compose: https://docs.docker.com/compose
- PostgreSQL: https://www.postgresql.org/docs
- Redis: https://redis.io/docs
- Next.js: https://nextjs.org/docs

---

**Status**: ✅ All services configured and tested
