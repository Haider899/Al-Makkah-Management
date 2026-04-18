# Installation Guide - Al Makkah Motors

Complete step-by-step installation guide for setting up Al Makkah Motors on your local machine or server.

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Prerequisites Installation](#prerequisites-installation)
3. [Project Setup](#project-setup)
4. [Database Configuration](#database-configuration)
5. [Environment Setup](#environment-setup)
6. [Running the Application](#running-the-application)
7. [Verification](#verification)
8. [Troubleshooting](#troubleshooting)
9. [Production Deployment](#production-deployment)

---

## System Requirements

### Minimum Requirements
- **CPU:** 2 cores
- **RAM:** 2GB
- **Disk Space:** 1GB
- **OS:** Linux, macOS, or Windows (with WSL2)

### Recommended Requirements
- **CPU:** 4+ cores
- **RAM:** 4GB+
- **Disk Space:** 5GB+
- **OS:** Linux (Ubuntu 20.04+) or macOS 10.15+

### Software Requirements
- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher (or pnpm v10+)
- **MySQL:** v8.0 or higher
- **Git:** v2.30 or higher
- **Modern Browser:** Chrome, Firefox, Safari, or Edge (latest)

---

## Prerequisites Installation

### 1. Install Node.js and npm

#### On Ubuntu/Debian:
```bash
# Update package manager
sudo apt update
sudo apt upgrade -y

# Install Node.js (v18 LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

#### On macOS:
```bash
# Using Homebrew
brew install node

# Or using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Verify installation
node --version
npm --version
```

#### On Windows:
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Follow the installation wizard
4. Verify in PowerShell:
```powershell
node --version
npm --version
```

### 2. Install pnpm (Recommended)

```bash
# Install globally
npm install -g pnpm

# Verify installation
pnpm --version
```

### 3. Install MySQL

#### On Ubuntu/Debian:
```bash
# Install MySQL Server
sudo apt install -y mysql-server

# Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql

# Secure MySQL installation
sudo mysql_secure_installation

# Verify installation
mysql --version
```

#### On macOS:
```bash
# Using Homebrew
brew install mysql

# Start MySQL
brew services start mysql

# Secure installation
mysql_secure_installation

# Verify installation
mysql --version
```

#### On Windows:
1. Download from [mysql.com](https://www.mysql.com/downloads/mysql/)
2. Run the installer
3. Follow the setup wizard
4. Choose setup type: "Server only" or "Full"
5. Configure MySQL Server (port 3306)
6. Create Windows service

### 4. Install Git

#### On Ubuntu/Debian:
```bash
sudo apt install -y git
```

#### On macOS:
```bash
brew install git
```

#### On Windows:
Download from [git-scm.com](https://git-scm.com/download/win)

---

## Project Setup

### Step 1: Clone Repository

```bash
# Navigate to your projects directory
cd ~/projects

# Clone the repository
git clone https://github.com/Haider899/Al-Makkah-Management.git

# Navigate into project
cd Al-Makkah-Management
```

### Step 2: Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

This will install all dependencies for both frontend and backend.

### Step 3: Verify Installation

```bash
# Check Node.js version
node --version

# Check npm/pnpm version
pnpm --version

# List installed packages
pnpm list | head -20
```

---

## Database Configuration

### Step 1: Create Database User

```bash
# Connect to MySQL
mysql -u root -p

# Enter root password when prompted
```

In MySQL shell:
```sql
-- Create database
CREATE DATABASE al_makkah_motors 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Create user (replace 'password' with strong password)
CREATE USER 'al_makkah'@'localhost' IDENTIFIED BY 'password';

-- Grant privileges
GRANT ALL PRIVILEGES ON al_makkah_motors.* TO 'al_makkah'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Exit MySQL
EXIT;
```

### Step 2: Verify Database Connection

```bash
# Test connection
mysql -u al_makkah -p -h localhost -D al_makkah_motors

# If successful, you'll see: mysql>
# Type 'EXIT;' to exit
```

### Step 3: Create .env.local File

```bash
# Navigate to project root
cd ~/projects/Al-Makkah-Management

# Create environment file
cat > .env.local << EOF
# Database Configuration
DATABASE_URL=mysql://al_makkah:password@localhost:3306/al_makkah_motors

# Authentication
JWT_SECRET=$(openssl rand -base64 32)

# Manus OAuth (get from Manus dashboard)
VITE_APP_ID=your-manus-app-id
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OAUTH_SERVER_URL=https://api.manus.im

# Environment
NODE_ENV=development
PORT=3000
EOF
```

**Important:** Replace `password` and `your-manus-app-id` with actual values.

### Step 4: Generate Secure JWT Secret

```bash
# Generate random secret (Linux/macOS)
openssl rand -base64 32

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and update `JWT_SECRET` in `.env.local`.

---

## Environment Setup

### Step 1: Generate Database Migrations

```bash
# Generate migrations from schema
pnpm drizzle-kit generate

# This creates migration files in drizzle/migrations/
```

### Step 2: Apply Database Migrations

```bash
# Apply migrations to database
pnpm drizzle-kit migrate

# Verify tables were created
mysql -u al_makkah -p al_makkah_motors -e "SHOW TABLES;"
```

Expected output:
```
+----------------------------+
| Tables_in_al_makkah_motors |
+----------------------------+
| documents                  |
| expenses                   |
| installments               |
| installment_payments       |
| notifications              |
| purchases                  |
| sales                      |
| users                      |
| vehicles                   |
+----------------------------+
```

### Step 3: Verify Environment Variables

```bash
# Check if .env.local is readable
cat .env.local

# Verify critical variables
echo $DATABASE_URL
echo $JWT_SECRET
echo $VITE_APP_ID
```

---

## Running the Application

### Development Mode

```bash
# Start development server
pnpm dev

# This will:
# - Start Express backend on http://localhost:3000
# - Start Vite frontend dev server
# - Enable hot module replacement (HMR)
# - Watch for file changes
```

Expected output:
```
> al-makkah-motors@1.0.0 dev
> NODE_ENV=development tsx watch server/_core/index.ts

[OAuth] Initialized with baseURL: https://api.manus.im
Server running on http://localhost:3000/
```

### Access the Application

1. Open browser to `http://localhost:3000`
2. Click "Sign In" button
3. Complete OAuth authentication
4. You'll be logged in as the owner
5. Start using the application

### Stopping the Server

```bash
# Press Ctrl+C in the terminal
# Or in another terminal:
lsof -ti:3000 | xargs kill -9
```

---

## Verification

### Verify Frontend

```bash
# Check if frontend is running
curl http://localhost:3000

# Should return HTML content
```

### Verify Backend API

```bash
# Check if backend is responding
curl http://localhost:3000/api/trpc/auth.me

# Should return JSON response
```

### Verify Database

```bash
# Check database connection
mysql -u al_makkah -p al_makkah_motors -e "SELECT COUNT(*) FROM users;"

# Should return: 0 or number of users
```

### Run Tests

```bash
# Run all tests
pnpm test

# Expected output:
# Test Files  2 passed (2)
# Tests  18 passed (18)
```

---

## Troubleshooting

### Issue: Port 3000 Already in Use

**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 pnpm dev
```

### Issue: Database Connection Error

**Solution:**
```bash
# Verify MySQL is running
sudo systemctl status mysql

# Start MySQL if stopped
sudo systemctl start mysql

# Check connection
mysql -u al_makkah -p -h localhost

# Verify DATABASE_URL format
echo $DATABASE_URL
# Should be: mysql://al_makkah:password@localhost:3306/al_makkah_motors
```

### Issue: Dependencies Installation Fails

**Solution:**
```bash
# Clear pnpm cache
pnpm store prune

# Remove node_modules and lock file
rm -rf node_modules pnpm-lock.yaml

# Reinstall
pnpm install
```

### Issue: Migration Fails

**Solution:**
```bash
# Check if database exists
mysql -u al_makkah -p -e "SHOW DATABASES;"

# Verify user permissions
mysql -u root -p -e "SHOW GRANTS FOR 'al_makkah'@'localhost';"

# Regenerate migrations
pnpm drizzle-kit generate

# Try migration again
pnpm drizzle-kit migrate
```

### Issue: OAuth Not Working

**Solution:**
```bash
# Verify OAuth credentials in .env.local
cat .env.local | grep VITE_APP_ID

# Check if VITE_APP_ID is set correctly
# Get correct ID from Manus dashboard
# Update .env.local and restart server
```

### Issue: Hot Module Replacement (HMR) Not Working

**Solution:**
```bash
# Clear Vite cache
rm -rf .vite

# Restart development server
pnpm dev

# Check browser console for errors
# Press F12 to open developer tools
```

### Issue: TypeScript Errors

**Solution:**
```bash
# Run type check
pnpm check

# Fix any reported errors
# Or disable strict mode in tsconfig.json temporarily

# Restart dev server
pnpm dev
```

---

## Production Deployment

### Step 1: Build for Production

```bash
# Build frontend and backend
pnpm build

# This creates:
# - dist/ folder with bundled code
# - Optimized for production
```

### Step 2: Set Production Environment

```bash
# Create .env.production
cat > .env.production << EOF
NODE_ENV=production
DATABASE_URL=mysql://al_makkah:password@prod-server:3306/al_makkah_motors
JWT_SECRET=your-production-secret
VITE_APP_ID=your-production-app-id
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OAUTH_SERVER_URL=https://api.manus.im
PORT=3000
EOF
```

### Step 3: Start Production Server

```bash
# Start production server
pnpm start

# Or use process manager
pm2 start "pnpm start" --name "al-makkah-motors"
```

### Step 4: Setup Reverse Proxy (Nginx)

```bash
# Install Nginx
sudo apt install -y nginx

# Create config
sudo nano /etc/nginx/sites-available/al-makkah-motors
```

Nginx configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/al-makkah-motors /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Setup SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

### Step 6: Setup Process Manager (PM2)

```bash
# Install PM2 globally
npm install -g pm2

# Start application
pm2 start "pnpm start" --name "al-makkah-motors"

# Setup auto-restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit
```

---

## Docker Setup (Optional)

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build
RUN pnpm build

# Expose port
EXPOSE 3000

# Start
CMD ["pnpm", "start"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: al_makkah_motors
      MYSQL_USER: al_makkah
      MYSQL_PASSWORD: password
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  app:
    build: .
    environment:
      DATABASE_URL: mysql://al_makkah:password@mysql:3306/al_makkah_motors
      JWT_SECRET: your-secret
      VITE_APP_ID: your-app-id
      NODE_ENV: production
    ports:
      - "3000:3000"
    depends_on:
      - mysql

volumes:
  mysql_data:
```

### Run with Docker

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## Maintenance

### Regular Backups

```bash
# Backup database
mysqldump -u al_makkah -p al_makkah_motors > backup_$(date +%Y%m%d).sql

# Backup application
tar -czf app_backup_$(date +%Y%m%d).tar.gz .
```

### Update Dependencies

```bash
# Check for updates
pnpm outdated

# Update all
pnpm update

# Update specific package
pnpm update package-name
```

### Monitor Application

```bash
# Check logs
pm2 logs al-makkah-motors

# Monitor resources
pm2 monit

# View status
pm2 status
```

---

## Support

For installation issues:
1. Check this guide thoroughly
2. Review troubleshooting section
3. Check GitHub issues
4. Create new issue with:
   - Error message
   - Steps to reproduce
   - System information
   - Environment variables (without secrets)

---

**Installation Complete! 🎉**

Your Al Makkah Motors system is now ready to use.

Start with: `pnpm dev`

Access at: `http://localhost:3000`
