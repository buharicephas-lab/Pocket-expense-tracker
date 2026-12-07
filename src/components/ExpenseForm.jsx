import { useState } from "react";

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !title.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Please enter a title and a valid positive amount.");
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: numericAmount,
      category,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setError("");
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <span className="heading-icon">+</span>
        <div>
          <h2>Add an expense</h2>
          <p>Record your daily spending.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Expense title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Lunch at school"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount (₦)</label>
            <input
              id="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="add-btn">
          + Add Expense
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;