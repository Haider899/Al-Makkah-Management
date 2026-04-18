# Features Documentation - Al Makkah Motors

Comprehensive documentation of all features in Al Makkah Motors system.

---

## Table of Contents

1. [Vehicle Inventory Management](#vehicle-inventory-management)
2. [Sales & Purchase Tracking](#sales--purchase-tracking)
3. [Expense Management](#expense-management)
4. [Installment Plans](#installment-plans)
5. [Financial Dashboard](#financial-dashboard)
6. [Reports & Export](#reports--export)
7. [Document Management](#document-management)
8. [Role-Based Access Control](#role-based-access-control)
9. [Multi-Language Support](#multi-language-support)
10. [Notifications System](#notifications-system)

---

## Vehicle Inventory Management

### Overview
Complete vehicle inventory system with detailed specifications, status tracking, and quick search capabilities.

### Features

#### Add Vehicle
- **Access:** Admin, Owner
- **Fields:**
  - Chassis Number (unique identifier)
  - Make (e.g., Toyota, BMW)
  - Model (e.g., Camry, 3 Series)
  - Year (manufacturing year)
  - Color
  - Purchase Price
  - Sale Price
  - Status (Available, Sold, Reserved, Maintenance)
  - Notes/Description

**How to Add:**
1. Navigate to Inventory page
2. Click "Add New Vehicle" button
3. Fill in all required fields
4. Click "Save"
5. Vehicle appears in inventory list

#### Edit Vehicle
- **Access:** Admin, Owner
- **Editable Fields:** All except Chassis Number
- **How to Edit:**
  1. Click vehicle in list
  2. Click "Edit" button
  3. Modify fields
  4. Click "Save"

#### Delete Vehicle
- **Access:** Admin, Owner
- **Warning:** Deletes all associated data
- **How to Delete:**
  1. Click vehicle in list
  2. Click "Delete" button
  3. Confirm deletion
  4. Vehicle removed from system

#### Search by Chassis Number
- **Access:** All users
- **Speed:** Instant search
- **How to Search:**
  1. Go to Inventory page
  2. Enter chassis number in search box
  3. Results appear in real-time
  4. Click result to view details

#### Vehicle Status Management
- **Available:** Vehicle ready for sale
- **Sold:** Vehicle sold (linked to sale transaction)
- **Reserved:** Vehicle reserved for customer
- **Maintenance:** Vehicle under repair/maintenance

**How to Change Status:**
1. Click vehicle
2. Update status dropdown
3. Click "Save"

#### Vehicle Details View
- **Information Displayed:**
  - Basic specs (make, model, year, color)
  - Pricing (purchase, sale, profit/loss)
  - Status and availability
  - Associated transactions
  - Linked documents
  - Maintenance history
  - Expense records

**How to View Details:**
1. Click vehicle in list
2. View all information in detail panel
3. See associated transactions
4. Download linked documents

---

## Sales & Purchase Tracking

### Sales Management

#### Record Sale
- **Access:** Admin, Owner, Staff (with permission)
- **Required Information:**
  - Vehicle (select from inventory)
  - Buyer Name
  - Buyer Phone
  - Buyer Email
  - Sale Date
  - Sale Price
  - Payment Method (Cash, Check, Bank Transfer, Installment)
  - Notes

**How to Record Sale:**
1. Go to Sales page
2. Click "Add New Sale"
3. Select vehicle from dropdown
4. Enter buyer information
5. Enter sale details
6. Click "Save"
7. System updates vehicle status to "Sold"

#### View Sales History
- **Information Shown:**
  - Sale date
  - Vehicle details
  - Buyer information
  - Sale price
  - Payment method
  - Profit/loss calculation

**How to View:**
1. Go to Sales page
2. View list of all sales
3. Click sale to see details
4. View profit calculation

#### Sales Metrics
- **Total Sales:** Number of vehicles sold
- **Total Revenue:** Sum of all sale prices
- **Average Sale Price:** Revenue / number of sales
- **Profit Margin:** (Revenue - Cost) / Revenue * 100

**How to View Metrics:**
1. Go to Sales page
2. Metrics displayed at top
3. Updated in real-time

### Purchase Management

#### Record Purchase
- **Access:** Admin, Owner
- **Required Information:**
  - Vehicle details (make, model, year, color, chassis)
  - Seller Name
  - Seller Phone
  - Seller Email
  - Purchase Date
  - Purchase Price
  - Payment Method
  - Notes

**How to Record Purchase:**
1. Go to Purchases page
2. Click "Add New Purchase"
3. Enter vehicle details
4. Enter seller information
5. Enter purchase details
6. Click "Save"
7. Vehicle added to inventory

#### View Purchase History
- **Information Shown:**
  - Purchase date
  - Vehicle details
  - Seller information
  - Purchase price
  - Payment method

**How to View:**
1. Go to Purchases page
2. View list of all purchases
3. Click purchase to see details

#### Purchase Metrics
- **Total Purchases:** Number of vehicles purchased
- **Total Cost:** Sum of all purchase prices
- **Average Purchase Price:** Total cost / number of purchases

---

## Expense Management

### Expense Categories

The system supports 11 expense categories:

1. **Maintenance & Repairs** - Vehicle repairs and maintenance
2. **Transport & Shipping** - Vehicle delivery and transport costs
3. **Customs & Import Duties** - Import and customs fees
4. **Insurance** - Vehicle insurance premiums
5. **Registration & Licensing** - Registration and license fees
6. **Marketing & Advertising** - Marketing and promotional costs
7. **Staff Salaries** - Employee salaries and wages
8. **Utilities & Rent** - Office utilities and rent
9. **Fuel & Energy** - Fuel and energy costs
10. **Equipment & Tools** - Equipment and tool purchases
11. **Miscellaneous** - Other expenses

### Record Expense

#### Vehicle-Level Expense
- **Access:** Admin, Owner
- **Required Information:**
  - Vehicle (select from inventory)
  - Category
  - Amount
  - Date
  - Description
  - Receipt/Invoice

**How to Record:**
1. Go to Expenses page
2. Click "Add New Expense"
3. Select "Vehicle Expense"
4. Select vehicle
5. Choose category
6. Enter amount and date
7. Add description
8. Click "Save"

#### Showroom-Level Expense
- **Access:** Admin, Owner
- **Required Information:**
  - Category
  - Amount
  - Date
  - Description
  - Receipt/Invoice

**How to Record:**
1. Go to Expenses page
2. Click "Add New Expense"
3. Select "Showroom Expense"
4. Choose category
5. Enter amount and date
6. Add description
7. Click "Save"

### View Expenses

#### Expense List
- **Filters Available:**
  - By category
  - By date range
  - By vehicle
  - By amount range

**How to View:**
1. Go to Expenses page
2. View list of all expenses
3. Use filters to narrow results
4. Click expense for details

#### Expense Breakdown
- **Visual Chart:** Bar chart showing expenses by category
- **Metrics:**
  - Total expenses
  - Expenses by category
  - Average expense amount
  - Highest expense category

**How to View:**
1. Go to Expenses page
2. Scroll to "Expense Breakdown" section
3. View bar chart
4. Hover for details

#### Expense Reports
- **Information Included:**
  - Total expenses by category
  - Date range analysis
  - Vehicle-specific expenses
  - Showroom-level expenses
  - Trend analysis

**How to Generate:**
1. Go to Reports page
2. Click "Expense Report"
3. Select date range
4. Click "Generate"
5. Download as text file

---

## Installment Plans

### Create Installment Plan

#### Plan Details
- **Access:** Admin, Owner
- **Required Information:**
  - Sale (select from sales list)
  - Number of installments
  - Installment amount
  - Start date
  - Due date for each installment
  - Payment terms

**How to Create:**
1. Go to Installments page
2. Click "Create New Plan"
3. Select sale transaction
4. Enter number of installments
5. System calculates installment amount
6. Set start date
7. Click "Create"

### Track Payments

#### Record Payment
- **Access:** Admin, Owner
- **Required Information:**
  - Installment plan
  - Payment amount
  - Payment date
  - Payment method
  - Reference number

**How to Record:**
1. Go to Installments page
2. Click installment plan
3. Click "Record Payment"
4. Enter payment details
5. Click "Save"
6. Payment marked as received

#### View Payment History
- **Information Shown:**
  - Payment date
  - Amount paid
  - Payment method
  - Reference number
  - Remaining balance

**How to View:**
1. Go to Installments page
2. Click installment plan
3. View "Payment History" section
4. See all payments recorded

### Installment Status

#### Plan Status
- **Active:** Plan with pending payments
- **Completed:** All payments received
- **Overdue:** Missed payment deadline

#### Payment Status
- **Pending:** Payment not yet received
- **Received:** Payment received on time
- **Overdue:** Payment not received by due date
- **Partial:** Partial payment received

### Installment Alerts

#### Due Payment Alert
- **Trigger:** Payment due within 7 days
- **Notification:** Sent to owner
- **Information:** Plan details, due date, amount

#### Overdue Payment Alert
- **Trigger:** Payment not received by due date
- **Notification:** Sent to owner
- **Information:** Plan details, overdue date, amount

---

## Financial Dashboard

### Key Metrics

#### Total Revenue
- **Calculation:** Sum of all sale prices
- **Display:** Currency formatted
- **Trend:** Shows change from previous period
- **Updated:** Real-time

#### Total Expenses
- **Calculation:** Sum of all expenses
- **Display:** Currency formatted
- **Breakdown:** By category
- **Updated:** Real-time

#### Net Profit
- **Calculation:** Total Revenue - Total Expenses
- **Display:** Currency formatted
- **Margin:** Profit / Revenue * 100
- **Status:** Green (positive) or Red (negative)

#### Total Inventory
- **Calculation:** Count of all vehicles
- **Breakdown:**
  - Available vehicles
  - Sold vehicles
  - Reserved vehicles
  - In maintenance

### Charts & Visualizations

#### Vehicle Status Distribution (Pie Chart)
- **Shows:** Percentage of vehicles by status
- **Colors:** Different color for each status
- **Interactive:** Click to filter

#### Expense Breakdown (Bar Chart)
- **Shows:** Total expenses by category
- **X-Axis:** Expense categories
- **Y-Axis:** Amount
- **Interactive:** Hover for details

#### Monthly Revenue Trend (Line Chart)
- **Shows:** Revenue over last 12 months
- **X-Axis:** Months
- **Y-Axis:** Revenue amount
- **Interactive:** Hover for exact values

### Recent Transactions

#### Recent Sales
- **Shows:** Last 5 sales
- **Information:** Date, vehicle, buyer, amount
- **Action:** Click to view details

#### Recent Purchases
- **Shows:** Last 5 purchases
- **Information:** Date, vehicle, seller, amount
- **Action:** Click to view details

#### Recent Expenses
- **Shows:** Last 5 expenses
- **Information:** Date, category, amount, description
- **Action:** Click to view details

---

## Reports & Export

### Available Reports

#### Sales Report
- **Contains:**
  - Total sales
  - Total revenue
  - Average sale price
  - Sales by date range
  - Top-selling vehicles
  - Profit analysis

**How to Generate:**
1. Go to Reports page
2. Click "Sales Report"
3. Select date range
4. Click "Generate"
5. Download as text file

#### Expense Report
- **Contains:**
  - Total expenses
  - Expenses by category
  - Average expense
  - Expenses by date range
  - Highest expense categories
  - Trend analysis

**How to Generate:**
1. Go to Reports page
2. Click "Expense Report"
3. Select date range
4. Click "Generate"
5. Download as text file

#### Financial Report
- **Contains:**
  - Total revenue
  - Total expenses
  - Net profit
  - Profit margin
  - Break-even analysis
  - Financial ratios

**How to Generate:**
1. Go to Reports page
2. Click "Financial Report"
3. Select date range
4. Click "Generate"
5. Download as text file

#### Inventory Report
- **Contains:**
  - Total vehicles
  - Vehicles by status
  - Vehicles by make/model
  - Inventory value
  - Available vehicles
  - Sold vehicles

**How to Generate:**
1. Go to Reports page
2. Click "Inventory Report"
3. Select date range
4. Click "Generate"
5. Download as text file

### Export Options

#### Text File Export
- **Format:** Plain text (.txt)
- **Content:** Formatted report data
- **Compatibility:** All systems
- **Size:** Small file size

**How to Export:**
1. Generate report
2. Click "Download as Text"
3. File saved to downloads folder

#### Custom Date Range
- **Start Date:** Select from calendar
- **End Date:** Select from calendar
- **Preset Options:** Today, This Week, This Month, This Year

---

## Document Management

### Upload Documents

#### Supported File Types
- PDF (.pdf)
- Images (.jpg, .png, .jpeg)
- Word (.doc, .docx)
- Excel (.xls, .xlsx)

#### Document Types
- **Registration:** Vehicle registration documents
- **Insurance:** Insurance certificates
- **Invoice:** Purchase/sale invoices
- **Inspection:** Vehicle inspection reports
- **Other:** Any other relevant documents

#### Upload Process
1. Go to Inventory page
2. Click vehicle
3. Scroll to "Documents" section
4. Click "Upload Document"
5. Select file
6. Choose document type
7. Click "Upload"
8. Document stored on S3

### Manage Documents

#### View Documents
- **Shows:** All documents for vehicle
- **Information:** File name, type, upload date, size
- **Action:** Click to download

#### Download Documents
1. Go to vehicle details
2. Scroll to "Documents"
3. Click document
4. File downloads to device

#### Delete Documents
1. Go to vehicle details
2. Scroll to "Documents"
3. Click "Delete" icon
4. Confirm deletion
5. Document removed from S3

### Document Security

- **S3 Storage:** Secure Amazon S3 storage
- **Encryption:** Files encrypted in transit and at rest
- **Access Control:** Only authorized users can access
- **Backup:** Automatic backups maintained
- **Retention:** Documents retained as per policy

---

## Role-Based Access Control

### User Roles

#### Owner
- **Permissions:** Full system access
- **Can Do:**
  - Add/edit/delete all data
  - View all reports
  - Manage users
  - Configure system
  - View all notifications
  - Export data

#### Admin
- **Permissions:** Full data management
- **Can Do:**
  - Add/edit/delete vehicles
  - Record sales/purchases
  - Manage expenses
  - Create installment plans
  - Generate reports
  - Upload documents
  - Cannot manage users or system settings

#### Staff
- **Permissions:** Limited data entry
- **Can Do:**
  - View inventory
  - View sales/purchases
  - View expenses
  - View reports (read-only)
  - Cannot delete or modify data
  - Cannot access sensitive information

### Access Control Enforcement

#### Backend Authorization
- Every API endpoint checks user role
- Unauthorized requests rejected
- Audit trail maintained

#### Frontend Authorization
- UI elements hidden based on role
- Actions disabled for unauthorized users
- Appropriate messages displayed

### How to Manage Users

#### Promote to Admin
- **Access:** Owner only
- **Process:**
  1. Go to Users page (Owner only)
  2. Select user
  3. Click "Promote to Admin"
  4. User gains admin permissions

#### Demote to Staff
- **Access:** Owner only
- **Process:**
  1. Go to Users page
  2. Select user
  3. Click "Demote to Staff"
  4. User loses admin permissions

---

## Multi-Language Support

### Supported Languages

#### English
- **Code:** en
- **Direction:** Left-to-Right (LTR)
- **Default:** Yes
- **Completeness:** 100%

#### Arabic (العربية)
- **Code:** ar
- **Direction:** Right-to-Left (RTL)
- **Default:** No
- **Completeness:** 100%

### Language Switching

#### How to Switch Language
1. Go to sidebar footer
2. Click language button
3. Select "English" or "العربية"
4. Page updates immediately
5. Preference saved

#### Supported Elements
- All UI labels
- Navigation menu
- Form labels
- Error messages
- Success messages
- Report text
- Charts and labels

### RTL Support

#### Automatic Layout Adjustment
- **Text Direction:** Automatically reversed for Arabic
- **Component Alignment:** Adjusted for RTL
- **Form Layout:** Mirrored for Arabic
- **Charts:** Axis labels adjusted

#### Implementation
- Document direction set to RTL
- CSS flexbox and grid adjusted
- Component margins and padding reversed
- Icon positions adjusted

---

## Notifications System

### Notification Types

#### Installment Due Alert
- **Trigger:** Payment due within 7 days
- **Recipient:** Owner
- **Content:** Plan details, due date, amount due
- **Action:** Click to view installment plan

#### Overdue Payment Alert
- **Trigger:** Payment not received by due date
- **Recipient:** Owner
- **Content:** Plan details, overdue date, amount due
- **Action:** Click to view installment plan

#### New Sale Notification
- **Trigger:** New sale recorded
- **Recipient:** Owner
- **Content:** Vehicle details, buyer, sale price
- **Action:** Click to view sale details

#### Large Expense Alert
- **Trigger:** Expense amount exceeds threshold
- **Recipient:** Owner
- **Content:** Expense details, amount, category
- **Action:** Click to view expense

### Notification Management

#### View Notifications
1. Click notification icon (top right)
2. View notification list
3. Click notification to view details
4. Mark as read

#### Notification Settings
- **Frequency:** Real-time
- **Channels:** In-app notifications
- **History:** All notifications retained

#### Clear Notifications
1. Go to notification center
2. Click "Clear All"
3. All read notifications removed

---

## Advanced Features

### Search & Filtering

#### Global Search
- **Scope:** Across all data
- **Speed:** Instant results
- **Filters:** By type, date, amount

#### Advanced Filters
- **Vehicle Filters:** By make, model, year, status
- **Transaction Filters:** By date range, amount, type
- **Expense Filters:** By category, date, amount

### Data Export

#### Export Formats
- **Text Files:** Plain text format
- **Future:** CSV, Excel, PDF support

#### Export Contents
- **Reports:** Full report data
- **Lists:** Vehicle, sales, purchase, expense lists
- **Custom:** Select specific fields

### Backup & Recovery

#### Automatic Backups
- **Frequency:** Daily
- **Retention:** 30 days
- **Location:** Secure storage

#### Manual Backup
- **Access:** Owner only
- **Process:** Click "Backup" button
- **Format:** Complete database dump

---

## Performance Features

### Optimization

#### Caching
- **Frontend:** Component caching
- **Backend:** Query result caching
- **Database:** Index optimization

#### Lazy Loading
- **Images:** Loaded on demand
- **Lists:** Paginated for performance
- **Charts:** Rendered efficiently

### Scalability

#### Database Optimization
- **Indexes:** Optimized for common queries
- **Partitioning:** Data organized efficiently
- **Archiving:** Old data archived automatically

#### Server Optimization
- **Load Balancing:** Distribute traffic
- **Caching:** Reduce database queries
- **CDN:** Static content delivery

---

**Feature Documentation Complete! 🎉**

For more information, see README.md and INSTALLATION.md
