import React from "react";

function AIInsight({ insight }) {
  return (
    <div className="ai-box">
      <h2>🤖 AI Insight</h2>
      <p>{insight}</p>
    </div>
  );
}

export default AIInsight;