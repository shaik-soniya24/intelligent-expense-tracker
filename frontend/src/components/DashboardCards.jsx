import React from "react";

function DashboardCards({ dashboard }) {
  return (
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
  );
}

export default DashboardCards;