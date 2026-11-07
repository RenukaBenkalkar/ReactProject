import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import BudgetTracker from "./pages/BudgetTracker";
import ActivitySearch from "./pages/ActivitySearch";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tripId, setTripId] = useState("");

  return (
    <div className="flex flex-col min min-h-screen">
      <Router>
        <Navbar
          isLoggedIn={isLoggedIn}
          onLogout={() => setIsLoggedIn(false)}
          tripId={tripId}
          setTripId={setTripId}
        />
        <div className="grow">
          <Routes>
            <Route path="/" element={<Home tripId={tripId} />} />
            <Route path="/TripPlanner" element={<TripPlanner />} />
            <Route path="/BudgetTracker/:id?" element={<BudgetTracker />} />
            <Route path="/ActivitySearch/:id?" element={<ActivitySearch />} />
            <Route
              path="/Login"
              element={<Login onLogin={() => setIsLoggedIn(true)} />}
            />
            <Route path="/SignUp" element={<SignUp />} />
          </Routes>
        </div>
      </Router>
      <Footer />
    </div>
  );
}
export default App;
