import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import SummaryCards from "../components/SummaryCards";
import BudgetCard from "../components/BudgetCards";
import ExpenseForm from "../components/ExpenseForm";
import CategoryChart from "../components/CategoryChart";
import ExpenseList from "../components/ExpenseList";
import MonthlySummary from "../components/MonthlySummary";

function Dashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
};
  const [expenses, setExpenses] = useState([]);

  const [budget, setBudget] = useState(null);
  const [budgetInput, setBudgetInput] = useState("");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [monthlyExpenses, setMonthlyExpenses] = useState([]);

  // =========================
  // Calculations
  // =========================

  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const transactionCount = expenses.length;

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

  // =========================
  // Category calculations
  // =========================

  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += Number(
        expense.amount
      );
    } else {
      categoryTotals[expense.category] = Number(
        expense.amount
      );
    }
  });

  const categoryChartData = Object.entries(
    categoryTotals
  ).map(([name, value]) => ({
    name,
    value,
  }));

  // =========================
  // Fetch all expenses
  // =========================

  const fetchExpenses = async () => {
    try {
      const response = await api.get("/expenses");
      setExpenses(response.data);
    } catch (error) {
      console.error(
        "Error fetching expenses:",
        error
      );
    }
  };

  // =========================
  // Fetch budget
  // =========================

  const fetchBudget = async () => {
    try {
      const response = await api.get("/budget");

      setBudget(response.data.amount);
      setBudgetInput(response.data.amount);
    } catch (error) {
      console.error(
        "Error fetching budget:",
        error
      );
    }
  };

  // =========================
  // Fetch current month's expenses
  // =========================

  const fetchMonthlyExpenses = async () => {
    try {
      const today = new Date();

      const year = today.getFullYear();
      const month = today.getMonth() + 1;

      const response = await api.get(
        `/expenses/monthly/${year}/${month}`
      );

      setMonthlyExpenses(response.data);
    } catch (error) {
      console.error(
        "Error fetching monthly expenses:",
        error
      );
    }
  };

  // =========================
  // Initial loading
  // =========================

  useEffect(() => {
    fetchExpenses();
    fetchBudget();
    fetchMonthlyExpenses();
  }, []);

  // =========================
  // Update budget
  // =========================

  const updateBudget = async (e) => {
    e.preventDefault();

    try {
      const response = await api.put("/budget", {
        amount: Number(budgetInput),
      });

      setBudget(response.data.amount);
    } catch (error) {
      console.error(
        "Error updating budget:",
        error
      );
    }
  };

  // =========================
  // Add / Update expense
  // =========================

  const addExpense = async (e) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        await api.put(`/expenses/${editingId}`, {
          amount: Number(amount),
          category: category,
          description: description,
        });

        setEditingId(null);
      } else {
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

      // Refresh data
      fetchExpenses();
      fetchMonthlyExpenses();
    } catch (error) {
      console.error(
        "Error saving expense:",
        error
      );
    }
  };

  // =========================
  // Delete expense
  // =========================

  const deleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);

      fetchExpenses();
      fetchMonthlyExpenses();
    } catch (error) {
      console.error(
        "Error deleting expense:",
        error
      );
    }
  };

  // =========================
  // Start editing
  // =========================

  const startEdit = (expense) => {
    setEditingId(expense.id);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDescription(expense.description);
  };

  // =========================
  // Cancel editing
  // =========================

  const cancelEdit = () => {
    setEditingId(null);
    setAmount("");
    setCategory("");
    setDescription("");
  };

  // =========================
  // UI
  // =========================

return (
    <div style={{ padding: "30px" }}>

       <div
    style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
    }}
>
    <h1 style={{ margin: 0 }}>
        Budget Saathi
    </h1>

    <button
        onClick={handleLogout}
        style={{
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            background: "#dc2626",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
        }}
    >
        Logout
    </button>
</div>
      {/* Summary */}
      <SummaryCards
        totalSpent={totalSpent}
        transactionCount={transactionCount}
        averageExpense={averageExpense}
      />

      {/* Monthly Summary */}
      <MonthlySummary
        monthlyExpenses={monthlyExpenses}
        budget={budget}
      />

      {/* Chart + Budget */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(350px, 1fr))",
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

      {/* Add / Edit Expense */}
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

      <hr />

      {/* Expense List */}
      <ExpenseList
        expenses={expenses}
        startEdit={startEdit}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}

export default Dashboard;