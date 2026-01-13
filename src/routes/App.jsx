import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./dashboard/Dashboard";
import Navbar from "../components/Navbar";
import Products from "./Products";
import Pricing from "./Pricing";
import Settings from "./Settings";
import PricingAnalytics from "./dashboard/PricingAnalytics";
import RevenueAnalytics from "./dashboard/RevenueAnalytics";



export default function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <BrowserRouter>
      {token && (
        <Navbar
          onLogout={handleLogout}
          links={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Products", to: "/products" },
            { label: "Pricing", to: "/pricing" },
            { label: "Settings", to: "/settings" },
          ]}
        />
      )}

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/products"
          element={<Products />}
        />
        <Route
          path="/pricing"
          element={<Pricing />}
        />
        <Route
          path="/settings"
          element={<Settings />}
        />
        <Route path="/dashboard/pricinganalytics" element={<PricingAnalytics/>}/>
        <Route path="/dashboard/revenueanalytics" element ={<RevenueAnalytics/>}/>
        
        <Route
          path="*"
          element={<Navigate to={token ? "/dashboard" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

function ProtectedRoute({ token, children }) {
  if (!token) return <Navigate to="/login" replace />;
  return children;
}