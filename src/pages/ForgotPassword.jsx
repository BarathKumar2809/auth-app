

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleForgot = (e) => {
    e.preventDefault();
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (storedUsers.find((u) => u.email === email)) {
      alert("Email found! You can change password now.");
      navigate("/change-password", { state: { email } });
    } else {
      alert("Email not registered.");
    }
  };

  return (
    <div className="container">
    <form onSubmit={handleForgot}>
      <h2>Forgot Password</h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Next</button>
      <p>
        <Link to="/">Back to Login</Link>
      </p>
    </form>
    </div>
  );
}