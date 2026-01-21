import React, { useMemo, useState } from "react";

export default function App() {
  // --- State ---
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  // --- Derived values ---
  const categories = useMemo(() => {
    // Keep it simple: fixed list (teacher-friendly)
    return ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];
  }, []);

  const filteredExpenses = useMemo(() => {
    if (filterCategory === "All") return expenses;
    return expenses.filter((e) => e.category === filterCategory);
  }, [expenses, filterCategory]);

  const totalSpent = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  // --- Handlers ---
  const handleAddExpense = (e) => {
    e.preventDefault();

    // Basic validation
    if (!title.trim()) return;
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) return;

    const newExpense = {
      id: Date.now(), // simple unique id
      title: title.trim(),
      amount: numericAmount,
      category,
      createdAt: new Date().toISOString(),
    };

    setExpenses((prev) => [newExpense, ...prev]);

    // Reset inputs
    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Personal Expense Tracker</h1>
        <p style={styles.subheading}>Add, view, filter, and delete expenses easily.</p>

        {/* Add Expense Form */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Add Expense</h2>

          <form onSubmit={handleAddExpense} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Title</label>
              <input
                style={styles.input}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Coffee"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Amount</label>
              <input
                style={styles.input}
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g., 50"
                min="0"
                step="0.01"
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Category</label>
              <select
                style={styles.input}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <button style={styles.button} type="submit">
              + Add
            </button>

            {/* Simple conditional UI rendering */}
            {(!title.trim() || !amount || Number(amount) <= 0) && (
              <p style={styles.helperText}>
                Tip: Enter a title and a valid amount to add an expense.
              </p>
            )}
          </form>
        </div>

        {/* Filter + Total */}
        <div style={styles.row}>
          <div style={{ ...styles.card, flex: 1 }}>
            <h2 style={styles.cardTitle}>Filter</h2>

            <div style={styles.field}>
              <label style={styles.label}>Filter by Category</label>
              <select
                style={styles.input}
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ ...styles.card, flex: 1 }}>
            <h2 style={styles.cardTitle}>Total Spent</h2>
            <p style={styles.totalAmount}>₹ {totalSpent.toFixed(2)}</p>
            <p style={styles.smallText}>
              Showing {filteredExpenses.length} expense(s)
              {filterCategory !== "All" ? ` in ${filterCategory}` : ""}.
            </p>
          </div>
        </div>

        {/* Expense List */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Expenses</h2>

          {filteredExpenses.length === 0 ? (
            <p style={styles.emptyText}>No expenses found. Add one above ✅</p>
          ) : (
            <div style={styles.list}>
              {filteredExpenses.map((exp) => (
                <div key={exp.id} style={styles.listItem}>
                  <div style={styles.listLeft}>
                    <p style={styles.expTitle}>{exp.title}</p>
                    <p style={styles.meta}>
                      {exp.category} • ₹ {exp.amount.toFixed(2)}
                    </p>
                  </div>

                  <button
                    style={styles.deleteButton}
                    onClick={() => handleDeleteExpense(exp.id)}
                    title="Delete expense"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <p style={styles.footer}>
          ✅ Concepts used: useState, props-like flow (data → UI), controlled inputs,
          map/filter/reduce, conditional rendering.
        </p>
      </div>
    </div>
  );
}

// --- Simple inline styling (teacher-friendly, no extra files needed) ---
const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px 16px",
    background: "#f4f6fb",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },
  container: {
    maxWidth: 900,
    margin: "0 auto",
  },
  heading: {
    margin: 0,
    fontSize: 32,
    fontWeight: 800,
    color: "#111827",
  },
  subheading: {
    marginTop: 8,
    marginBottom: 18,
    color: "#4b5563",
  },
  row: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    marginTop: 16,
  },
  card: {
    background: "white",
    borderRadius: 14,
    padding: 16,
    boxShadow: "0 8px 22px rgba(0,0,0,0.06)",
    border: "1px solid #eef2ff",
    marginTop: 16,
  },
  cardTitle: {
    margin: 0,
    marginBottom: 12,
    fontSize: 18,
    fontWeight: 700,
    color: "#111827",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr auto",
    gap: 12,
    alignItems: "end",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 13,
    color: "#374151",
    fontWeight: 600,
  },
  input: {
    padding: "10px 10px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: 14,
    background: "#fff",
  },
  button: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 14,
    background: "#2563eb",
    color: "white",
    height: 40,
  },
  helperText: {
    gridColumn: "1 / -1",
    margin: "6px 0 0",
    fontSize: 13,
    color: "#6b7280",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 12px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
  },
  listLeft: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  expTitle: {
    margin: 0,
    fontWeight: 800,
    color: "#111827",
  },
  meta: {
    margin: 0,
    color: "#6b7280",
    fontSize: 13,
  },
  deleteButton: {
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid #fecaca",
    background: "#fff1f2",
    cursor: "pointer",
    fontWeight: 700,
    color: "#b91c1c",
  },
  emptyText: {
    margin: 0,
    color: "#6b7280",
    fontSize: 14,
  },
  totalAmount: {
    margin: 0,
    fontSize: 28,
    fontWeight: 900,
    color: "#111827",
  },
  smallText: {
    marginTop: 6,
    marginBottom: 0,
    color: "#6b7280",
    fontSize: 13,
  },
  footer: {
    marginTop: 16,
    color: "#6b7280",
    fontSize: 12,
    textAlign: "center",
  },
};
