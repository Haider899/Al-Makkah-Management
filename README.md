# Al Makkah Motors - Professional Car Showroom Management System

A comprehensive, elegant web application for managing vehicle inventory, sales, purchases, expenses, installments, and financial analytics. Built with modern technologies and designed for both Arabic and English users with full RTL support.

**🌐 Live Demo:** [makkahmotors-slpqhm5z.manus.space](https://makkahmotors-slpqhm5z.manus.space)

---

## ✨ Features

### 🚗 Vehicle Inventory Management
- **Add, Edit, Delete Vehicles** - Manage complete vehicle collection with detailed specifications
- **Chassis Number Search** - Fast, instant search across all vehicle records
- **Vehicle Status Tracking** - Monitor availability (Available, Sold, Reserved, Maintenance)
- **Detailed Vehicle Information** - Store chassis number, make, model, year, color, purchase price, sale price
- **Document Management** - Upload and link vehicle documents (registration, insurance, invoices) with S3 storage

### 💰 Sales & Purchase Tracking
- **Sales Transaction Recording** - Track all vehicle sales with buyer details and pricing
- **Purchase Transaction Recording** - Log vehicle purchases with seller information
- **Transaction History** - View complete transaction history per vehicle
- **Buyer/Seller Management** - Store and manage buyer and seller contact information
- **Transaction Date & Amount Tracking** - Detailed financial records

### 💸 Expense Management
- **Categorized Expenses** - Track 11 expense categories:
  - Maintenance & Repairs
  - Transport & Shipping
  - Customs & Import Duties
  - Insurance
  - Registration & Licensing
  - Marketing & Advertising
  - Staff Salaries
  - Utilities & Rent
  - Fuel & Energy
  - Equipment & Tools
  - Miscellaneous
- **Vehicle-Level Expenses** - Link expenses to specific vehicles
- **Showroom-Level Expenses** - Track general business expenses
- **Expense Breakdown Reports** - Visual breakdown by category

### 📅 Installment Plan Management
- **Create Payment Schedules** - Define installment plans for sold vehicles
- **Payment Tracking** - Mark individual payments as received
- **Due/Overdue Alerts** - Automatic notifications for payment milestones
- **Payment History** - View complete payment records per installment plan
- **Remaining Balance Tracking** - Monitor outstanding amounts

### 📊 Financial Dashboard
- **Key Metrics Cards** - Display total revenue, expenses, net profit, inventory count
- **Vehicle Status Distribution** - Pie chart showing vehicle status breakdown
- **Expense Breakdown Chart** - Bar chart of expenses by category
- **Monthly Revenue Trends** - Line chart showing revenue over time
- **Recent Transactions Summary** - Quick view of latest sales and purchases
- **Profit Margin Analysis** - Calculate and display profit margins

### 📄 Reports & Export
- **Sales Reports** - Generate sales summaries with revenue analysis
- **Expense Reports** - Detailed expense breakdowns by category and date
- **Financial Reports** - Profit & loss statements
- **Inventory Reports** - Vehicle status and valuation reports
- **Text File Export** - Download reports as text files
- **Date Range Filtering** - Generate reports for specific periods

### 📱 PDF Document Management
- **Secure S3 Storage** - All documents stored securely on Amazon S3
- **Document Upload** - Upload registration, insurance, and invoice documents
- **Document Retrieval** - Download documents linked to vehicles
- **File Type Support** - PDF, images, and document formats
- **Document Organization** - Organize by vehicle and document type

### 👥 Role-Based Access Control
- **Owner Access** - Full system access and administrative controls
- **Admin Access** - Complete feature access with data management
- **Staff Access** - Limited view-only or restricted data entry
- **Permission Enforcement** - Backend and frontend authorization
- **Audit Trail** - Track user actions and changes

### 🌍 Multi-Language & RTL Support
- **Arabic & English** - Full bilingual interface
- **Language Switcher** - Easy toggle between languages
- **RTL Layout** - Proper right-to-left layout for Arabic
- **Persistent Preference** - Remember user's language choice
- **100+ Translations** - Comprehensive translation coverage

### 🔔 Automated Notifications
- **Installment Due Alerts** - Notify owner of upcoming payments
- **Overdue Payment Alerts** - Alert for missed payments
- **New Sale Notifications** - Notify owner of new sales
- **Large Expense Alerts** - Alert for significant expenses
- **Owner Dashboard** - View all notifications in one place

### 📱 Responsive Design
- **Desktop Optimized** - Full-featured desktop experience
- **Mobile Responsive** - Optimized for tablets and smartphones
- **Touch-Friendly** - Easy navigation on mobile devices
- **Adaptive Layouts** - Responsive grids and components
- **Cross-Browser Support** - Works on all modern browsers

---

## 🛠 Technology Stack

### Frontend
- **React 19** - Modern UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Recharts** - Data visualization
- **shadcn/ui** - Component library
- **Wouter** - Lightweight routing
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **Express 4** - Web framework
- **tRPC 11** - Type-safe API
- **Node.js** - Runtime environment
- **TypeScript** - Type safety

### Database
- **MySQL/TiDB** - Relational database
- **Drizzle ORM** - Type-safe ORM
- **Database Migrations** - Version control for schema

### Storage & Services
- **Amazon S3** - Secure document storage
- **Manus OAuth** - Authentication
- **Manus Notifications** - Owner alerts

### Development & Testing
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing framework
- **pnpm** - Package manager
- **Prettier** - Code formatting
- **TypeScript** - Type checking

---

## 📋 System Requirements

- **Node.js** - v18 or higher
- **pnpm** - v10 or higher (or npm/yarn)
- **MySQL** - v8 or higher (or compatible database)
- **Git** - For version control
- **Modern Browser** - Chrome, Firefox, Safari, Edge (latest versions)

---

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/Haider899/Al-Makkah-Management.git
cd Al-Makkah-Management
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Environment Setup
Create a `.env.local` file with your configuration:
```env
DATABASE_URL=mysql://user:password@localhost:3306/al_makkah_motors
JWT_SECRET=your-secret-key-here
VITE_APP_ID=your-manus-app-id
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OAUTH_SERVER_URL=https://api.manus.im
```

### 4. Database Setup
```bash
# Generate migrations from schema
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate
```

### 5. Start Development Server
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

---

## 📖 Installation Guide

### Prerequisites
- Node.js v18+ installed
- MySQL server running locally or remote access
- Git installed
- GitHub account (for cloning)

### Step-by-Step Installation

#### Step 1: Clone the Repository
```bash
git clone https://github.com/Haider899/Al-Makkah-Management.git
cd Al-Makkah-Management
```

#### Step 2: Install pnpm (if not installed)
```bash
npm install -g pnpm
```

#### Step 3: Install Project Dependencies
```bash
pnpm install
```

This will install all required packages for both frontend and backend.

#### Step 4: Configure Environment Variables
Create `.env.local` file in the project root:
```bash
# Database Configuration
DATABASE_URL=mysql://username:password@localhost:3306/al_makkah_motors

# Authentication
JWT_SECRET=your-random-secret-key-min-32-characters
VITE_APP_ID=your-manus-app-id

# OAuth Configuration
VITE_OAUTH_PORTAL_URL=https://auth.manus.im
OAUTH_SERVER_URL=https://api.manus.im

# Optional: S3 Configuration (if using custom S3)
# AWS_ACCESS_KEY_ID=your-key
# AWS_SECRET_ACCESS_KEY=your-secret
# AWS_S3_BUCKET=your-bucket
```

#### Step 5: Create Database
```bash
# Using MySQL CLI
mysql -u root -p
```

Then in MySQL:
```sql
CREATE DATABASE al_makkah_motors CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Step 6: Generate and Apply Database Migrations
```bash
# Generate migrations from schema
pnpm drizzle-kit generate

# Apply migrations to database
pnpm drizzle-kit migrate
```

#### Step 7: Start Development Server
```bash
pnpm dev
```

The application will start on `http://localhost:3000`

#### Step 8: Access the Application
- Open browser to `http://localhost:3000`
- Click "Sign In" to authenticate
- Start using the application

---

## 🧪 Testing

### Run All Tests
```bash
pnpm test
```

### Run Tests in Watch Mode
```bash
pnpm test -- --watch
```

### Run Specific Test File
```bash
pnpm test -- localization.test.ts
```

### Test Coverage
```bash
pnpm test -- --coverage
```

---

## 🏗 Build & Deployment

### Development Build
```bash
pnpm build
```

### Production Start
```bash
pnpm start
```

### Type Checking
```bash
pnpm check
```

### Code Formatting
```bash
pnpm format
```

---

## 📁 Project Structure

```
Al-Makkah-Management/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   │   ├── Dashboard.tsx       # Financial dashboard
│   │   │   ├── Inventory.tsx       # Vehicle inventory
│   │   │   ├── Sales.tsx           # Sales transactions
│   │   │   ├── Purchases.tsx       # Purchase transactions
│   │   │   ├── Expenses.tsx        # Expense tracking
│   │   │   ├── Installments.tsx    # Payment plans
│   │   │   ├── Reports.tsx         # Report generation
│   │   │   └── Home.tsx            # Landing page
│   │   ├── components/             # Reusable components
│   │   │   ├── DashboardLayout.tsx # Main layout
│   │   │   ├── VehicleForm.tsx     # Vehicle form
│   │   │   ├── SalesForm.tsx       # Sales form
│   │   │   ├── LanguageSwitcher.tsx # Language toggle
│   │   │   └── ...
│   │   ├── contexts/               # React contexts
│   │   │   ├── LanguageContext.tsx # Language management
│   │   │   └── ThemeContext.tsx    # Theme management
│   │   ├── hooks/                  # Custom hooks
│   │   │   ├── useTranslation.ts   # Translation hook
│   │   │   └── useAuth.ts          # Auth hook
│   │   ├── i18n/                   # Internationalization
│   │   │   └── translations.ts     # Language strings
│   │   ├── lib/                    # Utilities
│   │   │   └── trpc.ts             # tRPC client
│   │   ├── App.tsx                 # Main app component
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── public/                      # Static files
│   └── index.html                   # HTML template
├── server/                          # Express Backend
│   ├── routers.ts                  # tRPC procedures
│   ├── db.ts                       # Database helpers
│   ├── storage.ts                  # S3 storage helpers
│   ├── _core/                      # Core infrastructure
│   │   ├── index.ts                # Server entry
│   │   ├── context.ts              # tRPC context
│   │   ├── trpc.ts                 # tRPC setup
│   │   ├── auth.ts                 # Authentication
│   │   ├── oauth.ts                # OAuth flow
│   │   ├── llm.ts                  # LLM integration
│   │   ├── notification.ts         # Notifications
│   │   └── env.ts                  # Environment config
│   └── __tests__/                  # Backend tests
├── drizzle/                         # Database
│   ├── schema.ts                   # Database schema
│   └── migrations/                 # Migration files
├── shared/                          # Shared code
│   ├── const.ts                    # Constants
│   └── types.ts                    # Shared types
├── vitest.config.ts                # Test configuration
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript config
├── package.json                    # Dependencies
├── pnpm-lock.yaml                  # Lock file
└── README.md                        # This file
```

---

## 🔐 Security Features

- **OAuth 2.0 Authentication** - Secure user authentication
- **JWT Session Tokens** - Secure session management
- **Role-Based Access Control** - Permission enforcement
- **S3 Encryption** - Secure document storage
- **SQL Injection Prevention** - Parameterized queries via ORM
- **XSS Protection** - React's built-in XSS prevention
- **CSRF Protection** - Secure cookie handling
- **Environment Variables** - Sensitive data protection

---

## 🌐 API Documentation

### Authentication Endpoints
- `POST /api/oauth/callback` - OAuth callback handler
- `GET /api/trpc/auth.me` - Get current user
- `POST /api/trpc/auth.logout` - Logout user

### Vehicle Management
- `POST /api/trpc/vehicles.create` - Create vehicle
- `GET /api/trpc/vehicles.list` - List all vehicles
- `GET /api/trpc/vehicles.getById` - Get vehicle details
- `PUT /api/trpc/vehicles.update` - Update vehicle
- `DELETE /api/trpc/vehicles.delete` - Delete vehicle
- `GET /api/trpc/vehicles.searchByChassis` - Search by chassis number

### Sales & Purchases
- `POST /api/trpc/sales.create` - Record sale
- `GET /api/trpc/sales.list` - List sales
- `POST /api/trpc/purchases.create` - Record purchase
- `GET /api/trpc/purchases.list` - List purchases

### Expenses
- `POST /api/trpc/expenses.create` - Create expense
- `GET /api/trpc/expenses.list` - List expenses
- `DELETE /api/trpc/expenses.delete` - Delete expense

### Installments
- `POST /api/trpc/installments.create` - Create plan
- `GET /api/trpc/installments.list` - List plans
- `POST /api/trpc/installments.recordPayment` - Record payment

### Reports
- `GET /api/trpc/reports.getSalesReport` - Sales report
- `GET /api/trpc/reports.getExpenseReport` - Expense report
- `GET /api/trpc/reports.getFinancialReport` - Financial report
- `GET /api/trpc/reports.getInventoryReport` - Inventory report

### Documents
- `POST /api/trpc/documents.upload` - Upload document
- `GET /api/trpc/documents.getDownloadUrl` - Get download URL
- `DELETE /api/trpc/documents.delete` - Delete document

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 pnpm dev
```

### Database Connection Error
```bash
# Verify MySQL is running
mysql -u root -p

# Check DATABASE_URL in .env.local
echo $DATABASE_URL

# Test connection
mysql -u username -p -h localhost -D al_makkah_motors
```

### Dependencies Installation Issues
```bash
# Clear pnpm cache
pnpm store prune

# Remove node_modules and lock file
rm -rf node_modules pnpm-lock.yaml

# Reinstall
pnpm install
```

### Migration Errors
```bash
# Reset migrations (careful - deletes data)
pnpm drizzle-kit drop

# Regenerate and apply
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

### Tests Failing
```bash
# Clear vitest cache
pnpm test -- --clearCache

# Run tests again
pnpm test
```

### Build Errors
```bash
# Type check
pnpm check

# Clear build cache
rm -rf dist .vite

# Rebuild
pnpm build
```

---

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MySQL connection string | `mysql://user:pass@localhost:3306/db` |
| `JWT_SECRET` | Session signing secret | `your-secret-key-min-32-chars` |
| `VITE_APP_ID` | Manus OAuth app ID | `app-id-from-manus` |
| `VITE_OAUTH_PORTAL_URL` | OAuth portal URL | `https://auth.manus.im` |
| `OAUTH_SERVER_URL` | OAuth server URL | `https://api.manus.im` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `PORT` | Server port | `3000` |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software. All rights reserved.

---

## 📞 Support

For issues, questions, or feature requests, please:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include steps to reproduce bugs
4. Provide environment details

---

## 🎉 Acknowledgments

Built with modern web technologies and best practices for professional car showroom management.

**Version:** 1.0.0  
**Last Updated:** April 2026  
**Status:** Production Ready ✅

---

## 📊 Project Statistics

- **Total Features:** 11 major features
- **Database Tables:** 9 normalized tables
- **API Endpoints:** 50+ tRPC procedures
- **Test Coverage:** 18+ tests
- **Languages Supported:** 2 (English, Arabic)
- **Lines of Code:** 5000+
- **Development Time:** Professional grade

---

**Ready to manage your car showroom professionally! 🚗**
