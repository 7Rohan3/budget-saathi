function BudgetCard({
  budget,
  budgetInput,
  setBudgetInput,
  updateBudget,
  totalSpent,
  remainingBudget,
  budgetPercentage,
}) {
  const isOverBudget = remainingBudget < 0;

  const progress = Math.min(budgetPercentage, 100);

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        marginBottom: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              fontWeight: "700",
              color: "#6b7280",
              letterSpacing: "0.5px",
            }}
          >
            MONTHLY BUDGET
          </p>

          <h2 style={{ margin: "6px 0 0" }}>
            ₹{budget !== null ? budget.toFixed(2) : "0.00"}
          </h2>
        </div>

        <span style={{ fontSize: "28px" }}>💰</span>
      </div>

      <form
        onSubmit={updateBudget}
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <input
          type="number"
          value={budgetInput}
          onChange={(e) => setBudgetInput(e.target.value)}
          placeholder="Enter monthly budget"
          style={{
            flex: 1,
            padding: "11px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "11px 18px",
            border: "none",
            borderRadius: "8px",
            background: "#111827",
            color: "#ffffff",
            fontWeight: "600",
          }}
        >
          Set Budget
        </button>
      </form>

      {budget !== null && (
        <div style={{ marginTop: "24px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px",
              marginBottom: "8px",
            }}
          >
            <span>
              Spent: <strong>₹{totalSpent.toFixed(2)}</strong>
            </span>

            <strong>{budgetPercentage.toFixed(1)}%</strong>
          </div>

          <div
            style={{
              width: "100%",
              height: "10px",
              background: "#e5e7eb",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: isOverBudget ? "#dc2626" : "#2563eb",
                borderRadius: "10px",
                transition: "width 0.3s ease",
              }}
            />
          </div>

          <p
            style={{
              marginBottom: 0,
              marginTop: "12px",
              fontWeight: "600",
              color: isOverBudget ? "#dc2626" : "#16a34a",
            }}
          >
            {isOverBudget
              ? `⚠️ Over budget by ₹${Math.abs(
                  remainingBudget
                ).toFixed(2)}`
              : `₹${remainingBudget.toFixed(2)} remaining`}
          </p>
        </div>
      )}
    </div>
  );
}

export default BudgetCard;