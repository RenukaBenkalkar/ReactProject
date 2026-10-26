import { useState } from "react";
import React from "react";


// To define Expense type prior to using it
type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
}


const BudgetTracker = () => {
  const [budget, setBudget] = useState("");
  const [expenses, setExpenses] = useState < Expense[] > ([]);
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  //Need to be able to calculate total spent & then the remaining budget
  //total spent
  const totalSpent = expenses.reduce((currentTotal, expenses) => currentTotal + expenses.amount, 0);
  //remaining budget
  const remainingBudget = Number(budget) - totalSpent;

  const handleAddExpense = () => {
    if ("" === expenseDescription || "" === expenseAmount || "" === expenseCategory) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    if (!Number(expenseAmount) || Number(expenseAmount) <= 0) {
      setErrorMessage("Please enter a valid cost above 0");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(36),
      description: expenseDescription,
      amount: Number(expenseAmount),
      category: expenseCategory,
    };

    //to add new expenses to 'recent expenses'
    setExpenses([...expenses, newExpense]);
    setExpenseDescription("")
    setExpenseAmount("");
    setExpenseCategory("")
    setErrorMessage("");
  };


  return (


    <div className="flex flex-col items-center justify-start min-h-screen bg-[#F5E8D4]">
      <h2 className="text-3xl text-center font-bold mt-4 ">Budget Tracker</h2>
      <p className="text-center text-gray-600 mb-8">Budget your trip & manage your finances here</p>



      <div className="flex gap-8">


        <div className="rounded border p-3 bg-white w-64 text-center text-2xl">
          <label className="font-semibold text-lg"> Enter your budget:  </label>
          <input className="w-full text-center [appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            type="number"
            id="budget"
            placeholder="£0.00"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>


        <div className="rounded border p-3 bg-white w-64 text-center text-2xl">
          <label className="font-semibold text-lg"> Total spent: </label>
          <p>£{totalSpent.toFixed(2)}</p>
        </div>


        <div className="rounded border p-3 bg-white w-64 text-center text-2xl ">
          <label className="font-semibold text-lg"> Total budget remaining: </label>
          <p>£{remainingBudget.toFixed(2)}</p>
        </div>
      </div>



      <div className="rounded border p-3  bg-white text-center text-2xl mt-30 ">
        <h1 className="mb-3"> Add an expense from your trip</h1>

        <div className="flex gap-4">
          <input className=" text-lg text-center rounded border p-3 mb-5 "
            type="text"
            id="recent-expenses"
            placeholder="Expense description"
            required
            value={expenseDescription}
            onChange={(e) => setExpenseDescription(e.target.value)}
          />

          <input className="text-center text-lg rounded border p-3 flex-1 mb-5 [appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            type="number"
            id="expense-amount"
            placeholder="Expense amount"
            required
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
          />

          <select className=" text-center text-lg rounded border p-3 mb-5 flex-1  bg-white "
            id="expense-category"
            required
            value={expenseCategory}
            onChange={(e) => setExpenseCategory(e.target.value)}
          >
            <option value="">Choose a category</option>
            <option>Food</option>
            <option>Souveniers</option>
            <option>Accommodation</option>
            <option>Transport</option>
            <option>Other</option>
          </select>


        </div>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <button className=" text-sm rounded border p-3 " onClick={handleAddExpense}> + Add expense</button>

      </div>




      <div className="rounded border p-3 bg-white w-300 h-90 text-center text-2xl mt-15">
        <h3 className="text-gray-600 mb-5">Recent expenses</h3>
        {expenses.map(expense =>
          <div key={expense.id} className="flex justify-between text-left text-lg border-b py-2">
            <div> {expense.description} </div>
            <div> £{expense.amount.toFixed(2)} </div>
            <div>{expense.category}</div>

          </div>)}


      </div>
    </div>
  )
};

export default BudgetTracker;