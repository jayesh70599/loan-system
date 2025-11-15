# Loan Origination & Approval System

This project is a full-stack Loan Origination & Approval System built using Node.js (Express), MongoDB, and React (Vite). It provides a complete digital platform for customers to apply for loans and for officers to review and manage these applications.

This application fulfills all requirements specified in the project PDF, including a modular backend, JWT authentication, and a responsive React frontend.

## 🚀 Key Features

* **Role-Based Access Control:** Secure JWT authentication with separate routes and dashboards for **Customers** and **Loan Officers**.
* **Modular Backend:** A clean backend architecture separating logic into Routes, Controllers, and Services.
* **Automatic Eligibility Scoring:** When a customer applies, a backend service automatically calculates an `eligibilityScore` based on their income and credit score.
* **Officer Review Portal:** A dedicated dashboard for Loan Officers to view all `PENDING` loan applications.
* **Dynamic Interest Rates:** When an officer approves a loan, the system automatically assigns an `interestRate` based on the applicant's eligibility score.
* **Persistent Login:** The React app uses `localStorage` and `Context` to keep users logged in, even after a page refresh.
* **Officer Branch Registration:** Loan Officers specify their branch upon registration.

## 📦 Repository Structure

The repository is organized into two main folders as required:

## 🛠️ Setup & Installation

Follow these steps to get both the backend and frontend servers running locally.

### Prerequisites

* Node.js (v18.x or higher)
* MongoDB (A local instance or a free cloud-based [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account)

### 1. Backend Setup (`/backend`)

1.  **Navigate to the backend:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create Environment File:**
    Create a `.env` file in the `/backend` directory and add the following variables:
    ```.env
    # Port for the server (e.g., 5001)
    PORT=5001
    
    # Your MongoDB connection string
    MONGO_URI=mongodb+srv://jayesh70599_db_user:hcwFxnJb6ssxebhR@cluster0.qed0ivj.mongodb.net/?appName=Cluster0
    
    # A long, random string for signing JWTs
    JWT_SECRET=OpOnoT7CRAOvAVX/+DIHyKoTBgjCp/hUp/9X5t9V1W4=
    ```

4.  **Run the backend server:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:5001`.

### 2. Frontend Setup (`/frontend`)

1.  **Open a new terminal** and navigate to the frontend:
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the frontend server:**
    ```bash
    npm run dev
    ```
    The React app will start on `http://localhost:5173` (or the next available port) and open in your browser.

---

## 📖 API Documentation

The backend provides the following REST API endpoints. All routes (except `/api/auth/*`) require a `Bearer <token>` in the `Authorization` header.

### Auth Module (`/api/auth`)

**POST** `/api/auth/register`
* **Description:** Registers a new user (Customer or Officer).
* **Body:**
    ```json
    {
      "name": "Test Officer",
      "email": "officer@example.com",
      "password": "P@ssword",
      "role": "OFFICER",
      "branch": "Main Street Branch" 
    }
    ```
    *(Note: `branch` is only required if `role` is "OFFICER")*

**POST** `/api/auth/login`
* **Description:** Logs in a user and returns a JWT.
* **Body:**
    ```json
    { "email": "officer@example.com", "password": "P@ssword" }
    ```
* **Response:**
    ```json
    { "token": "<jwt>", "userId": "<ObjectId>", "role": "OFFICER" }
    ```

### Loan Module (`/api/loans`)

**POST** `/api/loans/apply`
* **Access:** Customer
* **Description:** Submits a new loan application and saves the customer's financial data.
* **Body:**
    ```json
    {
      "amountRequested": 50000,
      "tenureMonths": 24,
      "income": 100000,
      "creditScore": 750
    }
    ```
* **Response:**
    ```json
    { "loanId": "<ObjectId>", "message": "Loan application submitted." }
    ```

**GET** `/api/loans/my-loans`
* **Access:** Customer
* **Description:** Fetches all loan applications for the logged-in customer.

**GET** `/api/loans/:id/status`
* **Access:** Customer (Owner), Officer
* **Description:** Fetches the status and score for a specific loan.
* **Response:**
    ```json
    { "status": "APPROVED", "eligibilityScore": 0.56 }
    ```

### Officer Module (`/api/officer`)

**GET** `/api/officer/loans/pending`
* **Access:** Officer
* **Description:** Gets all loan applications with a `PENDING` status.

**POST** `/api/officer/loans/:id/review`
* **Access:** Officer
* **Description:** Approves or rejects a specific loan application. If approved, `interestRate` is calculated and saved.
* **Body:**
    ```json
    { "status": "APPROVED" }
    ```
* **Response:**
    ```json
    { 
      "message": "Loan approved", 
      "loan": { ...updated_loan_doc_with_interestRate } 
    }
    ```

---