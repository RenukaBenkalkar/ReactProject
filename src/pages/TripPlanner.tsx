import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LocationConfirmation from "../components/LocationConfirmation";
import { resumeToPipeableStream } from "react-dom/server";

function TripPlanner() {
  const [destination, setDestination] = useState(""); // React state to hold the trip destination entered by the user.
  const [countryCode, setCountryCode] = useState(""); // React state to hold the trip country code entered by the user.
  const [startDate, setStartDate] = useState(""); // React state to hold the trip start date entered by the user.
  const [endDate, setEndDate] = useState(""); // React state to hold the trip end date entered by the user.
  const [budget, setBudget] = useState(""); // React state to hold the trip budget entered by the user.
  const [errorMessage, setErrorMessage] = useState(""); // React state to hold error messages.
  const navigate = useNavigate();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 text-[#26343a]">
      {/* Introduces the page before the trip details form. */}
      <header className="rounded-lg bg-[#D97B56] p-6">
        <h1 className="text-3xl font-bold">Plan your next adventure</h1>

        <p className="mt-2 text-lg">
          Tell us where you're going and how much you'd like to spend.
        </p>
      </header>

      {/* Stacks the panels on mobile and places them side by side on wider screens. */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left column: trip details and submit button. */}
        <form
          className="rounded-lg border border-gray-200 bg-white p-6"
          onSubmit={async (event) => {
            event.preventDefault(); // Stop the browser's normal submission.
            if (
              "" === destination ||
              "" === countryCode ||
              "" === startDate ||
              "" === endDate ||
              "" === budget
            ) {
              setErrorMessage("Please fill in all fields");
              return;
            }

            const result = await fetch(`http://localhost:3000/api/trips`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: 1, // Use NULL when no user ID is supplied - to be connected from session id
                destination: destination,
                countryCode: countryCode,
                startDate: startDate,
                endDate: endDate,
                budget: budget,
              }),
            });

            //Will return a readable stream for the body which is a middle state because we can turn the body into json

            const resultBody = await result.json(); //add typescript
            const id = resultBody.tripId;
            console.log(resultBody);
            navigate(`/ActivitySearch/${id}`); // Open the activity search page.
          }}
        >
          <h2 className="text-xl font-bold">Your trip details</h2>

          {/* Trip destination. */}
          <LocationConfirmation
            OnLocationClicked={(name, country_code) => {
              setDestination(name);
              setCountryCode(country_code);
            }}
          />
          {/* Trip dates. */}
          <div className="mt-4">
            <label htmlFor="startDate" className="mb-2 block font-semibold">
              Start date
            </label>

            <input
              id="startDate"
              name="startDate"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full rounded border border-gray-300 bg-white p-3"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="endDate" className="mb-2 block font-semibold">
              End date
            </label>

            <input
              id="endDate"
              name="endDate"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full rounded border border-gray-300 bg-white p-3"
            />
          </div>

          {/* Trip budget in British pounds. */}
          <div className="mt-4">
            <label htmlFor="budget" className="mb-2 block font-semibold">
              How much would you like to spend? (£)
            </label>

            <input
              id="budget"
              name="budget"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 500"
              required
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              className="w-full rounded border border-gray-300 bg-white p-3"
            />
          </div>

          {/* The button submits this form. */}
          <button
            type="submit"
            className="mt-6 w-full rounded bg-[#176B8A] px-4 py-3 font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
          >
            Find activities
          </button>

          {/* Open Budget Tracker and carry over the entered budget. */}
          <button
            type="button"
            onClick={() =>
              navigate("/BudgetTracker", {
                state: { budget },
              })
            }
            className="my-2 w-full rounded bg-[#176B8A] px-4 py-3 font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
          >
            Track your Budget
          </button>
        </form>

        {/* Right column: Trip summary */}
        <section
          aria-labelledby="trip-summary-heading"
          className="rounded-lg bg-[#F5E9DB] p-6"
        >
          <h2 id="trip-summary-heading" className="text-xl font-bold">
            Your trip at a glance
          </h2>

          <dl className="mt-4 space-y-4">
            <div className="rounded-lg bg-white p-6 text-center">
              <dt className="text-sm">Destination</dt>
              <dd className="mt-2 font-bold">
                {destination || "Not entered yet"}
              </dd>
            </div>

            <div className="rounded-lg bg-white p-6 text-center">
              <dt className="text-sm">Travel dates</dt>
              <dd className="mt-2 font-bold">
                {startDate || "Choose start date"}
                {" to "}
                {endDate || "Choose end date"}
              </dd>
            </div>

            <div className="rounded-lg bg-white p-6 text-center">
              <dt className="text-sm">Total budget</dt>
              <dd className="mt-2 font-bold text-2xl text-[#176B8A]">
                {budget === "" ? "Not entered yet" : `£${budget}`}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-sm">
            Your selected activities and remaining budget will appear as you
            plan.
          </p>
        </section>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      </div>
    </main>
  );
}

export default TripPlanner;
