import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import TripPlanner from "./pages/TripPlanner";
import BudgetTracker from "./pages/BudgetTracker";
import ActivitySearch from "./pages/ActivitySearch";
import UserAccount from "./pages/UserAccount";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/TripPlanner" element={<TripPlanner />} />
          <Route path="/BudgetTracker" element={<BudgetTracker />} />
          <Route path="/ActivitySearch" element={<ActivitySearch />} />
          <Route path="/UserAccount" element={<UserAccount />} />
          <Route path="/LogIn" element={<Login />} />
        </Routes>
      </Router>
      <Footer />
    </>
  );
}
export default App;
