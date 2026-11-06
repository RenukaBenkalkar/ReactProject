import {
  NavLink,
  Link,
  useLocation,
  useNavigate,
  matchPath,
} from "react-router-dom";
import wisewanderLogo from "../assets/wise-wander-logo.svg";
import { useState, useEffect } from "react";

type NavbarProps = {
  isLoggedIn: boolean;
  onLogout: () => void;
  tripId: string;
  setTripId: (id: string) => void;
};

export default function Navbar({ isLoggedIn, onLogout }: NavbarProps) {
  const location = useLocation();
  const isLoginPage = location.pathname === "/Login";
  const isHomePage = location.pathname === "/";
  const navigate = useNavigate();
  const [tripId, setTripId] = useState<string | null>(null); //it can be text 
  //(such as "9") or null (meaning no trip has been remembered); it starts with null.

  useEffect(() => {
    const match = 
    matchPath("/BudgetTracker/:id", location.pathname) ||
    matchPath("/ActivitySearch/:id", location.pathname);

    const id = match?.params.id;

    if (id && id !== ":id") {
      setTripId(id);
    }
  }, [location.pathname]);

  const doLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        alert("Unable to log out");
        return;
      }

      setTripId(null);
      onLogout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
      alert("Unable to log out");
    }
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-[#f5e9d8] px-7 py-10">
      <Link
        to="/"
        className="flex items-center gap-4 text-3xl font-bold text-[#d97b56] no-underline"
      >
        <img src={wisewanderLogo} alt="WiseWander Logo" />
        <span>WiseWander</span>
      </Link>

      {!isLoginPage && (
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-2 bg-[#f5e9d8] px-6 py-3"
        >
          {isHomePage && !isLoggedIn && (
            <NavLink
              to="Login"
              end
              className={({ isActive }) =>
                `w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white ${
                  isActive ? "underline" : "no-underline"
                }`
              }
            >
              Login
            </NavLink>
          )}

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white ${
                isActive ? "underline" : "no-underline"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/TripPlanner"
            className={({ isActive }) =>
              `w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white ${
                isActive ? "underline" : "no-underline"
              }`
            }
          >
            Trip Planner
          </NavLink>

          <NavLink
            to={tripId ? `/BudgetTracker/${tripId}` : "/BudgetTracker"}
            className={({ isActive }) =>
              `w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white ${
                isActive ? "underline" : "no-underline"
              }`
            }
          >
            Budget Tracker
          </NavLink>

          <NavLink
            to={tripId ? `/ActivitySearch/${tripId}` : "/ActivitySearch"}
            className={({ isActive }) =>
              `w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white ${
                isActive ? "underline" : "no-underline"
              }`
            }
          >
            Activity Search
          </NavLink>

          {isLoggedIn && (
            <button
              type="button"
              onClick={doLogout}
              className="w-48 rounded-lg bg-[#d97b56] py-2 text-center font-bold text-white"
            >
              Logout
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
