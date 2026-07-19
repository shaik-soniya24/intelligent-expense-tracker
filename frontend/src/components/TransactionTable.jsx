import React from "react";

function TransactionTable({ transactions, deleteTransaction }) {
  return (
    <>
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
              <td colSpan="6">No Transactions Found</td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.type}</td>
                <td>₹ {t.amount}</td>
                <td>{t.category}</td>
                <td>{t.description}</td>
                <td>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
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
    </>
  );
}

export default TransactionTable;