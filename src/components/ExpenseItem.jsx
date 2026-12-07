function ExpenseItem({ expense, onDelete }) {
  const icons = {
    Food: "🍔",
    Transport: "🚌",
    Bills: "🧾",
    Other: "🛍️",
  };

  return (
    <article className="expense-item">
      <div className={`expense-icon ${expense.category.toLowerCase()}`}>
        {icons[expense.category]}
      </div>

      <div className="expense-details">
        <h3>{expense.title}</h3>
        <span className="category-label">{expense.category}</span>
      </div>

      <strong className="expense-amount">
        ₦{expense.amount.toLocaleString("en-NG", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </strong>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(expense.id)}
        aria-label={`Delete ${expense.title}`}
      >
        Delete
      </button>
    </article>
  );
}

export default ExpenseItem;