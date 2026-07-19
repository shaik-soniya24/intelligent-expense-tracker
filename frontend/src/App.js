import React, { useEffect, useState } from "react";
import "./App.css";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [dashboard, setDashboard] = useState({
    total_income: 0,
    total_expense: 0,
    balance: 0,
    ai_insight: ""
  });

  const [transactions, setTransactions] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    description: ""
  });

  // Load Dashboard
  const fetchDashboard = async () => {
    const res = await fetch("http://127.0.0.1:5000/dashboard");
    const data = await res.json();
    setDashboard(data);
  };

  // Load Transactions
  const fetchTransactions = async () => {
    const res = await fetch("http://127.0.0.1:5000/transactions");
    const data = await res.json();
    setTransactions(data);
  };


  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.type.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || t.type === filter;

    return matchesSearch && matchesFilter;
  });

  useEffect(() => {
    fetchDashboard();
    fetchTransactions();
  }, []);

  // Add Transaction
  const addTransaction = async () => {
    if (!form.amount || !form.description) {
      alert("Please fill all fields");
      return;
    }

    const url = editingId
      ? `http://127.0.0.1:5000/update-transaction/${editingId}`
      : "http://127.0.0.1:5000/add-transaction";

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        amount: Number(form.amount),
      }),
    });

    setForm({
      type: "expense",
      amount: "",
      description: "",
    });

    setEditingId(null);

    fetchDashboard();
    fetchTransactions();
  };
  const editTransaction = (transaction) => {
    setEditingId(transaction.id);

    setForm({
      type: transaction.type,
      amount: transaction.amount,
      description: transaction.description,
    });
  };

  // We'll save the transaction ID in the next step

  const deleteTransaction = async (id) => {
    await fetch(`http://127.0.0.1:5000/delete-transaction/${id}`, {
      method: "DELETE",
    });

    fetchDashboard();
    fetchTransactions();
  };

  const exportCSV = () => {
    window.open("http://127.0.0.1:5000/export-csv", "_blank");
  };
  return (
    <div className="container">

      <h1>💰 Intelligent Expense Tracker</h1>

      <div className="form">

        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button onClick={addTransaction}>
          {editingId ? "Update Transaction" : "Add Transaction"}
        </button>

      </div>

      <div className="cards">

        <div className="card income">
          <h2>Income</h2>
          <h3>₹ {dashboard.total_income}</h3>
        </div>

        <div className="card expense">
          <h2>Expense</h2>
          <h3>₹ {dashboard.total_expense}</h3>
        </div>

        <div className="card balance">
          <h2>Balance</h2>
          <h3>₹ {dashboard.balance}</h3>
        </div>

      </div>

      <div className="ai-box">
        <h2>🤖 AI Insight</h2>
        <p>{dashboard.ai_insight}</p>
      </div>
      <ExpenseChart
        income={dashboard.total_income}
        expense={dashboard.total_expense}
      />

      <input
        type="text"
        placeholder="🔍 Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          margin: "20px 0",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px"
        }}

      />
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "8px",
          marginLeft: "10px"
        }}
      >
        <option value="all">All Transactions</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button
        onClick={exportCSV}
        style={{
          background: "#16a34a",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "20px 0",
          fontSize: "16px"
        }}
      >
        📤 Export Transactions (CSV)
      </button>

      <h2>Transaction History</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {transactions.length === 0 ? (
            <tr>
              <td colSpan="5">No Transactions Found</td>
            </tr>
          ) : (
            filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.type}</td>
                <td>₹ {t.amount}</td>
                <td>{t.category}</td>
                <td>{t.description}</td>
                <td>
                  <button
                    onClick={() => editTransaction(t)}
                    style={{
                      background: "#2563eb",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      marginRight: "8px"
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;