function MonthlySummary({
  monthlyExpenses,
  budget,
}) {
  const monthlyTotal = monthlyExpenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  const transactionCount = monthlyExpenses.length;

  const budgetPercentage =
    budget && budget > 0
      ? (monthlyTotal / budget) * 100
      : 0;

  const remainingBudget =
    budget !== null && budget !== undefined
      ? budget - monthlyTotal
      : null;

  let status = "No budget set";
  let statusColor = "#6b7280";

  if (budget !== null && budget !== undefined) {
    if (budgetPercentage > 100) {
      status = "🔴 Budget exceeded";
      statusColor = "#dc2626";
    } else if (budgetPercentage >= 70) {
      status = "🟡 Watch your spending";
      statusColor = "#d97706";
    } else {
      status = "🟢 Healthy spending";
      statusColor = "#16a34a";
    }
  }

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "24px",
        marginBottom: "30px",
        boxShadow:
          "0 4px 12px rgba(0, 0, 0, 0.05)",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#6b7280",
          fontSize: "13px",
          fontWeight: "700",
        }}
      >
        THIS MONTH
      </p>

      <h2
        style={{
          fontSize: "30px",
          margin: "6px 0",
        }}
      >
        ₹{monthlyTotal.toFixed(2)}
      </h2>

      <p
        style={{
          margin: "0 0 18px",
          color: "#6b7280",
          fontSize: "14px",
        }}
      >
        {transactionCount} transaction
        {transactionCount !== 1 ? "s" : ""}
      </p>

      {budget !== null &&
        budget !== undefined && (
          <>
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              <span>Budget used</span>

              <strong>
                {budgetPercentage.toFixed(1)}%
              </strong>
            </div>

            <div
              style={{
                width: "100%",
                height: "9px",
                background: "#e5e7eb",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(
                    budgetPercentage,
                    100
                  )}%`,
                  height: "100%",
                  background:
                    budgetPercentage > 100
                      ? "#dc2626"
                      : budgetPercentage >= 70
                      ? "#d97706"
                      : "#16a34a",
                  borderRadius: "10px",
                }}
              />
            </div>

            <p
              style={{
                margin: "12px 0 0",
                fontWeight: "600",
              }}
            >
              {remainingBudget >= 0
                ? `₹${remainingBudget.toFixed(
                    2
                  )} remaining`
                : `₹${Math.abs(
                    remainingBudget
                  ).toFixed(
                    2
                  )} over budget`}
            </p>
          </>
        )}

      <p
        style={{
          marginBottom: 0,
          marginTop: "16px",
          color: statusColor,
          fontWeight: "600",
        }}
      >
        {status}
      </p>
    </div>
  );
}

export default MonthlySummary;