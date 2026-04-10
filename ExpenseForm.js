import React, { useState } from "react";
import axios from "axios";

function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newExpense = {
      amount,
      category,
      description,
    };

    try {
      await axios.post("http://localhost:5000/api/expenses/add", newExpense);

      alert("Expense Added!");

      // 🔥 IMPORTANT: call parent function
      onAdd();

      // clear fields
      setAmount("");
      setCategory("");
      setDescription("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="number" placeholder="Amount" value={amount}
        onChange={(e) => setAmount(e.target.value)} />

      <input type="text" placeholder="Category" value={category}
        onChange={(e) => setCategory(e.target.value)} />

      <input type="text" placeholder="Description" value={description}
        onChange={(e) => setDescription(e.target.value)} />

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;