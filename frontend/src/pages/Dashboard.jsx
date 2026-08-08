import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(null);
const [budgetInput, setBudgetInput] = useState("");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  // Calculate total amount spent
  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Calculate number of transactions
  const transactionCount = expenses.length;

  // Calculate average expense
  const averageExpense =
    transactionCount > 0
      ? totalSpent / transactionCount
      : 0;

  const remainingBudget =
  budget !== null
    ? budget - totalSpent
    : 0;

  const budgetPercentage =
  budget && budget > 0
    ? (totalSpent / budget) * 100
    : 0;

  // Calculate spending by category
  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += Number(expense.amount);
    } else {
      categoryTotals[expense.category] = Number(expense.amount);
    }
  });

  // Convert category data into Recharts format
  const categoryChartData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  // Continue with useEffect...

  useEffect(() => {
    fetchExpenses();
    fetchBudget();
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
  const fetchBudget = async () => {
  try {
    const response = await api.get("/budget");
    setBudget(response.data.amount);
    setBudgetInput(response.data.amount);
  } catch (error) {
    console.error("Error fetching budget:", error);
  }
};
const updateBudget = async (e) => {
  e.preventDefault();

  try {
    const response = await api.put("/budget", {
      amount: Number(budgetInput),
    });

    setBudget(response.data.amount);
  } catch (error) {
    console.error("Error updating budget:", error);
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
      <h1>Budget Saathi</h1>
      
      <h2>Spending by Category</h2>

{Object.keys(categoryTotals).length === 0 ? (
  <p>No category data yet.</p>
) : (
  <div style={{ marginBottom: "30px" }}>
    {Object.entries(categoryTotals).map(
      ([category, total]) => (
        <div
          key={category}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <strong>{category}</strong>
          <p>₹{total.toFixed(2)}</p>
        </div>
      )
    )}
  </div>
)}{categoryChartData.length > 0 && (
  <div style={{ width: "100%", height: 350 }}>
    <ResponsiveContainer  width="100%" height="100%">
      <PieChart>
        <Pie
          data={categoryChartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label={({ name }) => name}
        />

        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
)}
      <div
      
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  }}
  
>
  <div
    style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "180px",
    }}
  >
    <h3>Total Spent</h3>
    <p>₹{totalSpent.toFixed(2)}</p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "180px",
    }}
  >
    <h3>Transactions</h3>
    <p>{transactionCount}</p>
  </div>

  <div
    style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "180px",
    }}
  >
    <h3>Average Expense</h3>
    <p>₹{averageExpense.toFixed(2)}</p>
  </div>
</div>
<h2>Monthly Budget</h2>

<form onSubmit={updateBudget}>
  <input
    type="number"
    value={budgetInput}
    onChange={(e) => setBudgetInput(e.target.value)}
    placeholder="Enter monthly budget"
  />

  <button type="submit" style={{ marginLeft: "10px" }}>
    Set Budget
  </button>
</form>

{budget !== null && (
  <div
    style={{
      border: "1px solid #ccc",
      padding: "20px",
      marginTop: "20px",
      marginBottom: "30px",
      borderRadius: "8px",
    }}
  >
    <h3>Budget: ₹{budget.toFixed(2)}</h3>

    <p>Spent: ₹{totalSpent.toFixed(2)}</p>

    <p>Remaining: ₹{remainingBudget.toFixed(2)}</p>

    <p>Used: {budgetPercentage.toFixed(1)}%</p>
  </div>
)}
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