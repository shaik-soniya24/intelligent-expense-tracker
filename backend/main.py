import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS
import csv
from flask import send_file
import os

from ai_engine import categorize_transaction, generate_insight

app = Flask(__name__)
CORS(app)

# -------------------------
# DATABASE SETUP
# -------------------------
def get_db():
    conn = sqlite3.connect("expense.db")
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Users Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)

    # Transactions Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT,
            amount REAL,
            category TEXT,
            description TEXT
        )
    """)

    conn.commit()
    conn.close()
    
init_db()

# -------------------------
# HOME
# -------------------------
@app.route("/")
def home():
    return jsonify({"message": "Intelligent Expense Tracker Running 🚀"})

# -------------------------
# ADD TRANSACTION (AI ENABLED)
# -------------------------
@app.route("/add-transaction", methods=["POST"])
def add_transaction():
    data = request.json

    description = data.get("description")
    category = categorize_transaction(description)

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO transactions (type, amount, category, description)
        VALUES (?, ?, ?, ?)
    """, (
        data.get("type"),
        data.get("amount"),
        category,
        description
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Transaction saved successfully",
        "auto_category": category
    })

# -------------------------
# GET TRANSACTIONS
# -------------------------
@app.route("/transactions", methods=["GET"])
def get_transactions():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM transactions")
    rows = cursor.fetchall()

    conn.close()

    result = []
    for r in rows:
        result.append({
            "id": r[0],
            "type": r[1],
            "amount": r[2],
            "category": r[3],
            "description": r[4]
        })

    return jsonify(result)

# -------------------------
# DELETE TRANSACTION
# -------------------------
@app.route("/delete-transaction/<int:id>", methods=["DELETE"])
def delete_transaction(id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM transactions WHERE id=?", (id,))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Transaction deleted successfully"
    })

# -------------------------
# UPDATE TRANSACTION
# -------------------------
@app.route("/update-transaction/<int:id>", methods=["PUT"])
def update_transaction(id):
    data = request.json

    description = data.get("description")
    category = categorize_transaction(description)

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE transactions
        SET type=?, amount=?, category=?, description=?
        WHERE id=?
    """, (
        data.get("type"),
        data.get("amount"),
        category,
        description,
        id
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Transaction updated successfully"
    })
# -------------------------
# DASHBOARD (AI INSIGHT)
# -------------------------
@app.route("/dashboard", methods=["GET"])
def dashboard():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT SUM(amount) FROM transactions WHERE type='income'")
    income = cursor.fetchone()[0] or 0

    cursor.execute("SELECT SUM(amount) FROM transactions WHERE type='expense'")
    expense = cursor.fetchone()[0] or 0

    conn.close()

    insight = generate_insight(expense, income)

    return jsonify({
        "total_income": income,
        "total_expense": expense,
        "balance": income - expense,
        "ai_insight": insight
    })


@app.route("/export-csv", methods=["GET"])
def export_csv():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM transactions")
    rows = cursor.fetchall()
    conn.close()

    filename = "transactions.csv"

    with open(filename, "w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)
        writer.writerow(["ID", "Type", "Amount", "Category", "Description"])
        writer.writerows(rows)

    return send_file(filename, as_attachment=True)
# -------------------------
# RUN SERVER
# -------------------------
if __name__ == "__main__":
    app.run(debug=True)