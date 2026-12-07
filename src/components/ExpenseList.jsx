import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <div className="empty-state">
          <span>🧾</span>
          <h3>No expenses found</h3>
          <p>Add an expense or select another category.</p>
        </div>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default ExpenseList;