import { useEffect, useState } from "react";
import api from "../services/api";
import SummaryCards from "../components/SummaryCards";
import BudgetCard from "../components/BudgetCards";
import ExpenseForm from "../components/ExpenseForm";
import CategoryChart from "../components/CategoryChart";
import ExpenseList from "../components/ExpenseList";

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
  <div
  style={{
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px 20px",
  }}
>
    <h1
  style={{
    fontSize: "36px",
    marginBottom: "30px",
  }}
>
  Budget Saathi
</h1>

    <SummaryCards
      totalSpent={totalSpent}
      transactionCount={transactionCount}
      averageExpense={averageExpense}
    />

    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  }}
>
  <CategoryChart
    categoryChartData={categoryChartData}
  />

  <BudgetCard
    budget={budget}
    budgetInput={budgetInput}
    setBudgetInput={setBudgetInput}
    updateBudget={updateBudget}
    totalSpent={totalSpent}
    remainingBudget={remainingBudget}
    budgetPercentage={budgetPercentage}
  />
</div>

    <ExpenseForm
      editingId={editingId}
      amount={amount}
      setAmount={setAmount}
      category={category}
      setCategory={setCategory}
      description={description}
      setDescription={setDescription}
      addExpense={addExpense}
      cancelEdit={cancelEdit}
    />

    <ExpenseList
  expenses={expenses}
  startEdit={startEdit}
  deleteExpense={deleteExpense}
/>
</div>
);
}

export default Dashboard;
