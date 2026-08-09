function ExpenseList({ expenses, startEdit, deleteExpense }) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "24px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ margin: 0 }}>Recent Expenses</h2>

        <span
          style={{
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          {expenses.length} transaction
          {expenses.length !== 1 ? "s" : ""}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
            color: "#6b7280",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "10px" }}>
            💸
          </div>

          <p style={{ margin: 0 }}>
            No expenses yet.
          </p>

          <p
            style={{
              fontSize: "14px",
              marginTop: "6px",
            }}
          >
            Add your first expense above.
          </p>
        </div>
      ) : (
        <div>
          {expenses.map((expense) => (
            <div
              key={expense.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                padding: "16px 0",
                borderBottom: "1px solid #f0f0f0",
              }}
            >
              <div
                style={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <strong>{expense.category}</strong>

                  <span
                    style={{
                      background: "#f3f4f6",
                      color: "#4b5563",
                      padding: "4px 8px",
                      borderRadius: "20px",
                      fontSize: "12px",
                    }}
                  >
                    Expense
                  </span>
                </div>

                <p
                  style={{
                    margin: "6px 0 0",
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  {expense.description || "No description"}
                </p>
                {expense.created_at && (
  <p
    style={{
      margin: "4px 0 0",
      color: "#9ca3af",
      fontSize: "12px",
    }}
  >
    {new Date(expense.created_at).toLocaleDateString()}
  </p>
)}
              </div>

              <div
                style={{
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                <strong>
                  ₹{Number(expense.amount).toFixed(2)}
                </strong>

                <div style={{ marginTop: "8px" }}>
                  <button
                    onClick={() => startEdit(expense)}
                    style={{
                      padding: "6px 10px",
                      border: "1px solid #d1d5db",
                      borderRadius: "6px",
                      background: "#ffffff",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(expense.id)}
                    style={{
                      marginLeft: "8px",
                      padding: "6px 10px",
                      border: "1px solid #fecaca",
                      borderRadius: "6px",
                      background: "#fff5f5",
                      color: "#dc2626",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;