import React, { useState, useEffect } from 'react'
import './App.css';
import ExpenseForm from './Components/ExpenseForm';
import ExpenseList from './Components/ExpenseList';
import ExpenseChart from './Components/ExpenseChart';

const App = () => {

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const total = expenses.reduce((sum, item) => {
    return sum + Number(item.amount || 0);
  }, 0);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className="container">

      <div className="header">
        <h1>💰 Expense Dashboard</h1>
        <p>Track your daily spending</p>
      </div>

      <div className="summary">
        <div className="card">
          <h3>Total</h3>
          <p className="green">₹ {total}</p>
        </div>

        <div className="card">
          <h3>Entries</h3>
          <p>{expenses.length}</p>
        </div>
      </div>

      <div className="form-card">
        <ExpenseForm onAdd={addExpense} />
      </div>

      <div className="list">
        {expenses.length === 0 ? (
          <p className="empty">No expenses yet</p>
        ) : (
          <>
            <ExpenseList expenses={expenses} onDelete={deleteExpense} />
            <ExpenseChart expenses={expenses} />
          </>
        )}
      </div>

    </div>
  )
}

export default App;