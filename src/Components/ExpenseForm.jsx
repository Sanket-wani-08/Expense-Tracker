import React, { useState } from 'react'

const ExpenseForm = ({ onAdd }) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !amount) {
            alert("please fill the both fields")
            return;
        }

        const newExpense = {
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount)
        }
        onAdd(newExpense)

        setTitle("");
        setAmount("");
    };

    return (
        <div>
            <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
                <input type="text"
                    placeholder='Enter expense'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    name='title' />

                <input type="number"
                    placeholder='Enter amount'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    name='amount' />

                <button type="submit" className="add-btn">Add Expense</button>
            </form>
        </div>
    )
}

export default ExpenseForm;
