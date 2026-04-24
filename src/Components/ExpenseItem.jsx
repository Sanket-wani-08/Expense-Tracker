import React from 'react'

const ExpenseItem = ({ expense, onDelete }) => {
    return (
        <div className="expense-item">
            <span>{expense.title} - ₹ {expense.amount}</span>

            <button
                className="delete-btn"
                onClick={() => onDelete(expense.id)}
            >
                🗑
            </button>
        </div>
    )
}

export default ExpenseItem;