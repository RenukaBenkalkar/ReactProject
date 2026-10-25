import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? "active-link" : "")}
        >
        Home
      </NavLink>

      <NavLink
        to="/TripPlanner"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Trip Planner
      </NavLink>

      <NavLink
        to="/BudgetTracker"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Budget Tracker
      </NavLink>

      <NavLink
        to="/ActivitySearch"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        Activity Search
      </NavLink>

      <NavLink
        to="/UserAccount"
        className={({ isActive }) => (isActive ? "active-link" : "")}
      >
        User Account
      </NavLink>
    </nav>
  );
}
