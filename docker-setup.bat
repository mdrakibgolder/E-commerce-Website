@echo off
REM Docker setup script for Windows - Initializes project with Docker

echo 🐳 E-commerce Docker Setup
echo ==========================

REM Check if Docker is installed
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    echo Visit: https://www.docker.com/products/docker-desktop
    exit /b 1
)

REM Check if Docker Compose is installed
where docker-compose >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Docker Compose is not installed.
    exit /b 1
)

echo ✅ Docker is installed

REM Copy environment file
if not exist ".env.local" (
    echo 📝 Creating .env.local from .env.docker...
    copy .env.docker .env.local
    echo ⚠️  Please edit .env.local and add your Stripe keys:
    echo    - STRIPE_SECRET_KEY
    echo    - STRIPE_WEBHOOK_SECRET
    echo    - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
) else (
    echo ✅ .env.local already exists
)

REM Build the Docker image
echo 🔨 Building Docker image...
docker-compose build

REM Start services
echo 🚀 Starting services...
docker-compose up -d

REM Wait for services
echo ⏳ Waiting for services to be ready...
timeout /t 10 /nobreak

echo.
echo ✅ Setup Complete!
echo.
echo 🎉 Your services are running:
echo    - Next.js App: http://localhost:3000
echo    - PostgreSQL: localhost:5432
echo    - Redis: localhost:6379
echo.
echo 📋 Quick commands:
echo    npm run docker:logs   - View logs
echo    npm run docker:ps     - Check status
echo    npm run docker:down   - Stop services
echo.
echo 📖 For more info, see DOCKER_SETUP.md
