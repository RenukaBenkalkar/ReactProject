import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import BudgetTracker from "./pages/BudgetTracker";
import ActivitySearch from "./pages/ActivitySearch";
import UserAccount from "./pages/UserAccount";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | <Link to="/TripPlanner">Trip Planner</Link> |{" "}
        <Link to="/BudgetTracker">Budget Tracker</Link> |{" "}
        <Link to="/ActivitySearch">Activity Search</Link> |{" "}
        <Link to="/LogIn">Login</Link> |{" "}
        <Link to="/UserAccount">User Account</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/TripPlanner" element={<TripPlanner />} />
        <Route path="/BudgetTracker" element={<BudgetTracker />} />
        <Route path="/ActivitySearch" element={<ActivitySearch />} />
        <Route path="/UserAccount" element={<UserAccount />} />
        <Route path="/LogIn" element={<Login />} />
      </Routes>
    </Router>
  );
}
export default App;
