import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// To define Expense type prior to using it
type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
};

const BudgetTracker = () => {
  const [budget, setBudget] = useState<number>(0); // Start with the budget sent from Trip Planner.
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [trip, setTrip] = useState<{
    id: number;
    userId: number;
    destination: string;
    countryCode: string;
    startDate: string;
    endDate: string;
    budget: number;
    error?: string;
  }>();
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const FetchTrip = async () => {
      try {
        const result = await fetch(`http://localhost:3000/trips/${params.id}`);
        //Will return a readable stream for the body which is a middle state because we can turn the body into json
        const tripResult = await result.json();
        setTrip(tripResult);

        // Original code to fetch expenses
        const response = await fetch(
          `http://localhost:3000/api/expenses?trips_id=${tripResult.id}`,
          {
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("Unable to load expenses");
        }
        const data = await response.json();

        setExpenses(
          data.map((expense: Expense) => ({
            ...expense,
            id: String(expense.id),
            amount: Number(expense.amount),
          })),
        );

        setBudget(tripResult.budget);
      } catch (error) {
        console.error(error);
      }
    };
    FetchTrip();
  }, []);

  //Need to be able to calculate total spent & then the remaining budget
  //total spent
  const totalSpent = expenses.reduce(
    (currentTotal, expenses) => currentTotal + expenses.amount,
    0,
  );
  //remaining budget
  const remainingBudget = Number(budget) - totalSpent;

  const handleAddExpense = async () => {
    if (
      "" === expenseDescription ||
      "" === expenseAmount ||
      "" === expenseCategory
    ) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    if (!Number(expenseAmount) || Number(expenseAmount) <= 0) {
      setErrorMessage("Please enter a valid cost above 0");
      return;
    }

    //save the expense to mysql through our backend

    try {
      const response = await fetch("http://localhost:3000/api/expenses", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: expenseDescription,
          amount: Number(expenseAmount),
          category: expenseCategory,
          trips_id: trip?.id,
        }),
      });

      if (!response.ok) {
        setErrorMessage("Unable to save expense");
        return;
      }

      const data = await response.json();

      const newExpense: Expense = {
        id: String(data.expenseId),
        description: expenseDescription,
        amount: Number(expenseAmount),
        category: expenseCategory,
      };

      //to add new expenses to 'recent expenses'
      setExpenses([...expenses, newExpense]);
      setExpenseDescription("");
      setExpenseAmount("");
      setExpenseCategory("");
      setErrorMessage("");
    } catch (error) {
      console.error("Error saving expense:", error);
      setErrorMessage("Could not connect to the server");
    }
  };

  //Checking if the user has started a trip
  if (trip === undefined || trip.error === "Information not found") {
    return (
      <h2 className="flex flex-row grow p-[10px] gap-[10px] justify-between">
        No results found. Please ensure you are logged in and have planned a
        trip.
      </h2>
    );
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-[#F5E8D4]">
      <div className="w-full flex justify-end pr-12 pt-1">
        <button
          type="button"
          onClick={() => {
            navigate(`/ActivitySearch/${params.id}`);
          }}
          className="rounded bg-[#176B8A] px-4 py-3 font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
        >
          Find activities
        </button>
      </div>

      <h2 className="text-3xl text-center font-bold mt-4 ">Budget Tracker</h2>

      <p className="text-center text-gray-600 mb-8">
        Budget your trip & manage your finances here
      </p>

      <div className="flex gap-8">
        <div className="rounded border p-3 bg-white w-64 text-center text-2xl">
          <label className="font-semibold text-lg"> Enter your budget: </label>
          <input
            className="w-full text-center [appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            type="number"
            id="budget"
            placeholder="£0.00"
            required
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
        </div>

        <div className="rounded border p-3 bg-white w-64 text-center text-2xl">
          <label className="font-semibold text-lg"> Total spent: </label>
          <p>£{totalSpent.toFixed(2)}</p>
        </div>

        <div className="rounded border p-3 bg-white w-64 text-center text-2xl ">
          <label className="font-semibold text-lg">
            {" "}
            Total budget remaining:{" "}
          </label>
          <p>£{remainingBudget.toFixed(2)}</p>
        </div>
      </div>

      <div className="rounded border p-3  bg-white text-center text-2xl mt-30 ">
        <h1 className="mb-3"> Add an expense from your trip</h1>

        <div className="flex gap-4">
          <input
            className=" text-lg text-center rounded border p-3 mb-5 "
            type="text"
            id="recent-expenses"
            placeholder="Expense description"
            required
            value={expenseDescription}
            onChange={(e) => setExpenseDescription(e.target.value)}
          />

          <input
            className="text-center text-lg rounded border p-3 flex-1 mb-5 [appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
            type="number"
            id="expense-amount"
            placeholder="Expense amount"
            required
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
          />

          <select
            className=" text-center text-lg rounded border p-3 mb-5 flex-1  bg-white "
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
        <button
          className=" text-sm rounded border p-3 "
          onClick={handleAddExpense}
        >
          {" "}
          + Add expense
        </button>
      </div>

      <div className="rounded border p-3 bg-white w-300 h-90 text-center text-2xl mt-15">
        <h3 className="text-gray-600 mb-5">Recent expenses</h3>
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex justify-between text-left text-lg border-b py-2"
          >
            <div> {expense.description} </div>
            <div> £{expense.amount.toFixed(2)} </div>
            <div>{expense.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetTracker;
