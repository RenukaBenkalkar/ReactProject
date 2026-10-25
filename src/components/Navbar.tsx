import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-[#f5e9d8] px-6 py-2">
        <Link
        to="/"
        className="flex items-center gap-2 text-3xl font-bold text-black no-underline"
        >
            <span  //Logo placeholder
            aria-hidden="true"
            className="h-7 w-9 rounded-full bg-[#d97955]"
            />
            <span>WiseWander</span>
        </Link>
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center gap-2 bg-[#f5e9d8] px-6 py-10"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/TripPlanner"
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          Trip Planner
        </NavLink>

        <NavLink
          to="/BudgetTracker"
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          Budget Tracker
        </NavLink>

        <NavLink
          to="/ActivitySearch"
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          Activity Search
        </NavLink>

        { <NavLink
          to="/Login"
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          Login
        </NavLink> }

        {/* <NavLink
          to="/UserAccount"
          className={({ isActive }) =>
            `rounded-lg bg-[#d97955] px-4 py-1 text center font-bold text-white ${
              isActive ? "underline" : "no-underline"
            }`
          }
        >
          User Account
        </NavLink> */}

      </nav>
    </header>
  );
}
