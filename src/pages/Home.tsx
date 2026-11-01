import { Link } from "react-router-dom";
import tripIcon from "../assets/plan-your-next-trip.svg";
import budgetIcon from "../assets/manage-your-budget.svg";
import activityIcon from "../assets/explore-activities.svg";

function Home() {
  return (
    <div>
      
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-20 text-center">
        <h1 className="text-4xl font-bold text-[#26343A]">
          Feeling like travelling the WiseWander way?
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-lg text-[#26343A]">
          Plan your next adventure, manage your travel budget, and discover
          things to do, all in one place.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 py-20 px-50 md:grid-cols-3">
        <Link
          to="/TripPlanner"
          className="overflow-hidden rounded-lg text-center no-underline"
        >
          <div className="flex h-50 items-center justify-center bg-[#f5e9d8]">
            <img
              src={tripIcon}
              alt=""
              className="h-30 w-30"
              aria-hidden="true"
              />
          </div>

          <div className="bg-[#d97b56] p-10 text-white">
            <h2 
            className="text-xl font-bold">
                Plan your next trip
                </h2>
            <p className="mt-3">
              Choose destination, dates and your overall budget
            </p>
          </div>
        </Link>

        <Link
          to="/BudgetTracker"
          className="overflow-hidden rounded-lg text-center no-underline"
        >

        <div className="flex h-50 items-center justify-center bg-[#f5e9d8]">
             <img
              src={budgetIcon}
              alt=""
              className="h-30 w-30"
              aria-hidden="true"
              />
          </div>

          <div className="bg-[#d97b56] p-10 text-white">
            <h2 className="text-xl font-bold">
                Manage your budget
                </h2>
            <p className="mt-3">
              Plan your travel costs and track your spending
            </p>
          </div>

        </Link>
        <Link
          to="/ActivitySearch"
           className="overflow-hidden rounded-lg text-center no-underline"
        >
          <div className="flex h-50 items-center justify-center bg-[#f5e9d8]">
             <img
              src={activityIcon}
              alt=""
              className="h-30 w-30"
              aria-hidden="true"
              />
          </div>

          <div className="bg-[#d97b56] p-10 text-white">
            <h2 className="text-xl font-bold">
                Explore activities
                </h2>
            <p className="mt-3">
              Discover what is on at your chosen destination
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Home;
