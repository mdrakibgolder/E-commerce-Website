#!/bin/bash
# Docker setup script - Initializes project with Docker

set -e

echo "🐳 E-commerce Docker Setup"
echo "=========================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker Desktop first."
    echo "Visit: https://www.docker.com/products/docker-desktop"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed."
    exit 1
fi

echo "✅ Docker is installed"

# Copy environment file
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local from .env.docker..."
    cp .env.docker .env.local
    echo "⚠️  Please edit .env.local and add your Stripe keys:"
    echo "   - STRIPE_SECRET_KEY"
    echo "   - STRIPE_WEBHOOK_SECRET"
    echo "   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"
else
    echo "✅ .env.local already exists"
fi

# Build the Docker image
echo "🔨 Building Docker image..."
docker-compose build

# Start services
echo "🚀 Starting services..."
docker-compose up -d

# Wait for database to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
for i in {1..30}; do
    if docker-compose exec -T postgres pg_isready -U postgres &> /dev/null; then
        echo "✅ PostgreSQL is ready"
        break
    fi
    echo "⏳ Waiting... ($i/30)"
    sleep 1
done

# Wait for Redis to be ready
echo "⏳ Waiting for Redis to be ready..."
for i in {1..30}; do
    if docker-compose exec -T redis redis-cli ping &> /dev/null; then
        echo "✅ Redis is ready"
        break
    fi
    echo "⏳ Waiting... ($i/30)"
    sleep 1
done

echo ""
echo "✅ Setup Complete!"
echo ""
echo "🎉 Your services are running:"
echo "   - Next.js App: http://localhost:3000"
echo "   - PostgreSQL: localhost:5432"
echo "   - Redis: localhost:6379"
echo ""
echo "📋 Quick commands:"
echo "   npm run docker:logs   - View logs"
echo "   npm run docker:ps     - Check status"
echo "   npm run docker:down   - Stop services"
echo ""
echo "📖 For more info, see DOCKER_SETUP.md"
