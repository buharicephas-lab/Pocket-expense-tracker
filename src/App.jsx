import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./App.css";

const initialExpenses = [
  { id: 1, title: "Lunch at school", amount: 1500, category: "Food" },
  { id: 2, title: "Transport to campus", amount: 800, category: "Transport" },
  { id: 3, title: "Internet subscription", amount: 3000, category: "Bills" },
  { id: 4, title: "Notebook and pens", amount: 1200, category: "Other" },
];

const categories = ["All", "Food", "Transport", "Bills", "Other"];

function App() {
  const [expenses, setExpenses] = useState(() => {
  try {
    const savedExpenses = localStorage.getItem("pocket-expenses");

    if (savedExpenses) {
      const parsed = JSON.parse(savedExpenses);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }

    return initialExpenses;
  } catch {
    return initialExpenses;
  }
});
  const [filter, setFilter] = useState("All");

  useEffect(() => {
  try {
    localStorage.setItem(
      "pocket-expenses",
      JSON.stringify(expenses)
    );
  } catch (error) {
    console.warn("Unable to save expenses:", error);
  }
}, [expenses]);

  function addExpense(expense) {
    setExpenses((previous) => [...previous, expense]);
  }

  function deleteExpense(id) {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );
  }

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  const filteredTotal = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-icon">₦</div>
            <div>
              <h1>Pocket</h1>
              <span>EXPENSE TRACKER</span>
            </div>
          </div>
          <span className="header-tag">Personal Finance</span>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <p className="eyebrow">YOUR FINANCIAL OVERVIEW</p>
          <h2>Your spending dashboard</h2>
          <p>Track smarter. Spend wisely. Stay in control.</p>
        </section>

        <Summary expenses={filteredExpenses} />

        <div className="dashboard-grid">
          <div className="left-column">
            <ExpenseForm onAdd={addExpense} />

            <section className="panel breakdown-panel">
              <div className="section-heading">
                <div>
                  <h2>Spending breakdown</h2>
                  <p>See where your money goes.</p>
                </div>
              </div>

              <div
                className="breakdown-bar"
                aria-label="Spending by category"
              >
                {categories.slice(1).map((category) => {
                  const total = filteredExpenses
                    .filter((expense) => expense.category === category)
                    .reduce((sum, expense) => sum + expense.amount, 0);

                  return (
                    <div
                      key={category}
                      className={`bar-segment ${category.toLowerCase()}`}
                      style={{
                        width: `${filteredTotal ? (total / filteredTotal) * 100 : 0}%`,
                      }}
                    />
                  );
                })}
              </div>

              <div className="breakdown-grid">
                {categories.slice(1).map((category) => {
                  const total = filteredExpenses
                    .filter((expense) => expense.category === category)
                    .reduce((sum, expense) => sum + expense.amount, 0);

                  return (
                    <div className="breakdown-item" key={category}>
                      <span className={`dot ${category.toLowerCase()}`} />
                      <div>
                        <p>{category}</p>
                        <strong>
                          ₦{total.toLocaleString("en-NG", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="panel transactions-panel">
            <div className="section-heading">
              <div>
                <h2>Recent expenses</h2>
                <p>{filteredExpenses.length} recorded transactions</p>
              </div>
            </div>

            <div className="filters" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${filter === category ? "active" : ""}`}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <ExpenseList
              expenses={filteredExpenses}
              onDelete={deleteExpense}
            />
          </section>
        </div>
      </main>

      <footer>
        <strong>Pocket Expense Tracker</strong>
        <p>Designed & developed by Buhari Ayomide Cephas</p>
        <p>Built with React | ProTech Rise Academy</p>
      </footer>
    </div>
  );
}

export default App;