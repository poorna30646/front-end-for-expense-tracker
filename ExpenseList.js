import React, { useEffect, useState } from "react";
import axios from "axios";

function ExpenseList({ refresh }) {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [refresh]);

  return (
    <div>
      <h2>Expense List</h2>
      {expenses.map((exp) => (
        <div key={exp._id}>
          ₹{exp.amount} - {exp.category} - {exp.description}
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;