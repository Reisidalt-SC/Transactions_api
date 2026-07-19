# Transactions API

A simple and efficient Node.js REST API designed to track financial transactions, manage income and expenses, and categorize them using custom tags.

## 🚀 Features

- **Transaction Tracking**: Log financial movements with amounts, dates, types (income/expense), and descriptions.
- **Tag Categorization**: Group transactions using flexible tags (e.g., "Food", "Salary", "Rent") to understand spending habits.
- **Automated Database Setup**: Includes built-in seeding scripts to initialize the application with predefined tags.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL / MySQL (via Sequelize ORM)
- **Database Management**: Sequelize

---

## 📁 Project Structure

```text
Transactions_api-main/
├── src/
│   ├── config/       # Database connection setup
│   ├── controllers/  # Business logic and database operations
│   ├── models/       # Sequelize schema definitions (Transactions, Tags)
│   ├── router/       # Express HTTP route mappings
│   └── seeds/        # Initial data seeding scripts (e.g., seedTags.js)
├── app.js            # Main server file
├── .env.example      # Environment variables template
└── package.json      # Node.js dependencies and run scripts
