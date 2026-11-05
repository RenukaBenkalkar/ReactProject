import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import BudgetTracker from "./pages/BudgetTracker";
import ActivitySearch from "./pages/ActivitySearch";
import UserAccount from "./pages/UserAccount";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function RememberTrip({ setTripId }) {
  
}


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tripId, setTripId] = useState(null); //remember the trip id

  return (
    <div className="flex flex-col min min-h-screen">
      <Router>
        <Navbar isLoggedIn={isLoggedIn} onLogout={() => setIsLoggedIn(false)} />
        <div className="grow">
          <Routes>
            <Route path="/" element={<Home tripId={tripId} />} />
            <Route path="/TripPlanner" element={<TripPlanner />} />
            <Route path="/BudgetTracker/:id" element={<BudgetTracker />} />
            <Route path="/ActivitySearch/:id" element={<ActivitySearch />} />
            <Route path="/UserAccount" element={<UserAccount />} />
            <Route
              path="/LogIn"
              element={<Login onLogin={() => setIsLoggedIn(true)} />}
            />
            <Route path="/Signin" element={<Signin />} />
          </Routes>
        </div>
      </Router>
      <Footer />
    </div>
  );
}
export default App;
