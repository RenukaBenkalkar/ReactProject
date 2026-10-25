import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `rounded-lg bg-[#d97b56] px-4 py-1 text center font-bold text-white ${
            isActive ? "underline" : "no-underline"
          }`
        }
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
