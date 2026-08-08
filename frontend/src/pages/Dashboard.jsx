import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Get all expenses
  const fetchExpenses = async () => {
    try {
      const response = await api.get("/expenses");
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  // Add or update expense
  const addExpense = async (e) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        // Update existing expense
        await api.put(`/expenses/${editingId}`, {
          amount: Number(amount),
          category: category,
          description: description,
        });

        setEditingId(null);
      } else {
        // Create new expense
        await api.post("/expenses", {
          amount: Number(amount),
          category: category,
          description: description,
        });
      }

      // Clear form
      setAmount("");
      setCategory("");
      setDescription("");

      // Refresh expense list
      fetchExpenses();
    } catch (error) {
      console.error("Error saving expense:", error);
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);

      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  // Start editing an expense
  const startEdit = (expense) => {
    setEditingId(expense.id);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDescription(expense.description);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setAmount("");
    setCategory("");
    setDescription("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>💰 Budget Saathi</h1>

      {/* Add / Edit Expense Form */}
      <h2>
        {editingId !== null ? "Edit Expense" : "Add Expense"}
      </h2>

      <form onSubmit={addExpense}>
        <div>
          <label>Amount</label>
          <br />

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </div>

        <br />

        <div>
          <label>Category</label>
          <br />

          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Food, Travel, Shopping..."
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />

          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What did you spend on?"
          />
        </div>

        <br />

        <button type="submit">
          {editingId !== null
            ? "Update Expense"
            : "Add Expense"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      {/* Expense List */}
      <h2>Recent Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        expenses.map((expense) => (
          <div
            key={expense.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{expense.category}</h3>

            <p>₹{expense.amount}</p>

            <p>{expense.description}</p>

            <div>
              <button
                onClick={() => startEdit(expense)}
              >
                Edit
              </button>

              <button
                onClick={() => deleteExpense(expense.id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;