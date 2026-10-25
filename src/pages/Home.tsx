import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      
      <h1>Feeling like travelling the WiseWander way?</h1>
      <p>
        Plan your next adventure, manage your travel budget, and discover things
        to do, all in one place.
      </p>

    <div>
        {
          <Link
            to="/Login"
            className="rounded-lg bg-[#d97b56] px-4 py-2 font-bold text-white"
        >          
            Login
          </Link>
        }
      </div>
        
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
