import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await fetch("http://localhost:8008/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess("Signup successful! Please log in.");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setError(data.message || "Signup failed");
      }
    } catch {
      setError("Network error");
    }
  };

  return (
    <>
      <main
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          width: "100vw",
          background: "#222"
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ backgroundColor: "white", width: "400px", height: "400px",display:"flex"}}
        >
          <ul
            style={{
              listStyle: "none",
              height: "100%",
              padding: "0px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <li id="signupform">
              <input
                id="signup-nameid"
                type="text"
                placeholder="Choose a UserName"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </li>

            <li id="signupform">
              <input
                id="signup-passwordid"
                type="password"
                placeholder="Choose a Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </li>

            <button type="submit">Sign Up</button>

            {error && <li style={{ color: "red" }}>{error}</li>}
            {success && <li style={{ color: "green" }}>{success}</li>}
          </ul>
        </form>
      </main>
      <style>{`
        #signupform,input{
          height:25px;
          gap:5px;
          width: 360px;
        }
      `}</style>
    </>
  );
}
