function ExpenseForm({
  editingId,
  amount,
  setAmount,
  category,
  setCategory,
  description,
  setDescription,
  addExpense,
  cancelEdit,
}) {
  const inputStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginTop: "6px",
    outline: "none",
  };

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "24px",
        marginBottom: "30px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      }}
    >
      <h2 style={{ marginTop: 0 }}>
        {editingId !== null ? "Edit Expense" : "Add Expense"}
      </h2>

      <form onSubmit={addExpense}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
          }}
        >
          <div>
            <label>Amount</label>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              style={inputStyle}
            />
          </div>

          <div>
            <label>Category</label>

            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Food, Travel, Shopping..."
              style={inputStyle}
            />
          </div>

          <div>
            <label>Description</label>

            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What did you spend on?"
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button
            type="submit"
            style={{
              padding: "11px 20px",
              border: "none",
              borderRadius: "8px",
              background: "#111827",
              color: "#ffffff",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {editingId !== null
              ? "Update Expense"
              : "Add Expense"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              style={{
                marginLeft: "10px",
                padding: "11px 20px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                background: "#ffffff",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;