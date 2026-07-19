# Database Design – Intelligent Expense Tracker

## 1. Overview

The Intelligent Expense Tracker uses a relational database (SQLite for initial development) to store and manage user financial data. The database is designed to support scalability, AI analysis, and efficient querying of transactions and financial insights.

---

## 2. Database Tables

## 2.1 Users Table

Stores user account information.

**Fields:**

* user_id (Primary Key)
* name
* email
* password_hash
* created_at

---

## 2.2 Transactions Table

Stores all income and expense records.

**Fields:**

* transaction_id (Primary Key)
* user_id (Foreign Key)
* type (income/expense)
* amount
* category
* description
* source (manual/receipt/ai/bank_statement)
* date_created

---

## 2.3 Categories Table

Stores spending categories.

**Fields:**

* category_id (Primary Key)
* user_id (Foreign Key)
* category_name
* budget_limit

---

## 2.4 Receipts Table

Stores uploaded receipts and extracted data.

**Fields:**

* receipt_id (Primary Key)
* user_id (Foreign Key)
* image_path
* extracted_text
* processed_status
* linked_transaction_id

---

## 2.5 Budgets Table

Stores monthly budget settings.

**Fields:**

* budget_id (Primary Key)
* user_id (Foreign Key)
* month
* total_budget
* spent_amount
* remaining_amount

---

## 2.6 AI Insights Table

Stores AI-generated suggestions and analysis.

**Fields:**

* insight_id (Primary Key)
* user_id (Foreign Key)
* insight_type (warning/suggestion/prediction)
* message
* created_at

---

## 3. Relationships

* One User → Many Transactions
* One User → Many Receipts
* One User → Many Categories
* One User → Many Budgets
* One User → Many AI Insights

---

## 4. Database Design Principles

* Normalized structure to avoid data duplication
* Foreign key relationships for data integrity
* Scalable schema for future cloud migration
* Optimized for AI-based analytics queries

---

## 5. Future Enhancements

* Migration from SQLite to PostgreSQL or Firebase
* Real-time data syncing across devices
* Data encryption for financial security
* Advanced analytics tables for ML training
