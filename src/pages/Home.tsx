import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <div className="flex justify-end px-6 pr-12 py-3">
          <Link
            to="/Login"
            className="w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white"
          >
            Login
          </Link>
      </div>
    
    <section className="mx-auto max-w-4xl px-6 pb-10 pt-8 text-center">
      <h1 className="text-3xl font-bold text-[#26343A] md:text-4xl">
        Feeling like travelling the WiseWander way?
    </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">
        Plan your next adventure, manage your travel budget, and discover things
        to do, all in one place.
      </p>

 </section>
      <div className="home-cards">
        <Link to="/TripPlanner" className="home-card">
          <h2>Plan your next trip</h2>
          <p>Choose destination, dates and your overall budget</p>
        </Link>
        <Link to="/BudgetTracker" className="home-card">
          <h2>Manage your budget</h2>
          <p>Plan your travel costs and track your spending</p>
        </Link>
        <Link to="/ActivitySearch" className="home-card">
          <h2>Explore activities</h2>
          <p>Discover what is on at your chosen destination</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;
