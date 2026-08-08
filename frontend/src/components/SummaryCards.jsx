function SummaryCards({
  totalSpent,
  transactionCount,
  averageExpense,
}) {
  const cardStyle = {
    flex: 1,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "30px",
        flexWrap: "wrap",
      }}
    >
      <div style={cardStyle}>
        <h3>Total Spent</h3>
        <p
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: 0,
          }}
        >
          ₹{totalSpent.toFixed(2)}
        </p>
      </div>

      <div style={cardStyle}>
        <h3>Transactions</h3>
        <p
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: 0,
          }}
        >
          {transactionCount}
        </p>
      </div>

      <div style={cardStyle}>
        <h3>Average Expense</h3>
        <p
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: 0,
          }}
        >
          ₹{averageExpense.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default SummaryCards;