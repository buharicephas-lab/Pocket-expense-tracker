function Summary({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const highest = expenses.reduce(
    (max, expense) => Math.max(max, expense.amount),
    0
  );

  function formatMoney(amount) {
    return amount.toLocaleString("en-NG", {
      style: "currency",
      currency: "NGN",
    });
  }

  return (
    <section className="summary">
      <div className="total-card">
        <p>Total expenses</p>
        <h2>{formatMoney(total)}</h2>
        <span>Keep track of every naira.</span>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <p>Transactions</p>
          <h3>{expenses.length}</h3>
        </div>

        <div className="summary-card">
          <p>Highest expense</p>
          <h3>{formatMoney(highest)}</h3>
        </div>
      </div>
    </section>
  );
}

export default Summary;

