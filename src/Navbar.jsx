import { NavLink, useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";

export default function Navbar({ links = [], onLogout }) {
  const navigate = useNavigate();

  const baseLinkStyle = {
    textDecoration: "none",
    fontWeight: 500,
    color: "#374151",
    padding: "0.5rem 0.75rem",
    borderRadius: "8px",
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        height: "70px",
        background: "#ffffff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        padding: "0 32px",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <img
          src={logo}
          alt="Logo"
          style={{ height: "40px", width: "50px", objectFit: "contain" }}
        />
      </div>

      {/* Nav Links */}
      <nav style={{ marginLeft: "auto", display: "flex", gap: "24px" }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              ...baseLinkStyle,
              background: isActive ? "#e0e7ff" : "transparent",
              color: isActive ? "#1d4ed8" : "#374151",
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={() => {
          onLogout();
          navigate("/login");
        }}
        style={{
          marginLeft: "32px",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          border: "1px solid #e5e7eb",
          background: "black",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </header>
  );
}
