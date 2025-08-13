
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword]= useState("");
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();


    if(password !== confirmPassword){
        alert("passwords do not match");
        return;
    }
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (storedUsers.find((u) => u.email === email)) {
      alert("Email already registered!");
      return;
    }

    storedUsers.push({ email, password });
    localStorage.setItem("users", JSON.stringify(storedUsers));
    alert("Sign up successful! Please login.");
    navigate("/");
  };

  return (
     <div className="container">
    <form onSubmit={handleSignUp}>
      <h2>Sign Up</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <input
      type= "password"
      placeholder="Confirm password"
      value={confirmPassword}
      onChange={(e)=> setConfirmPassword(e.target.value)}
      required/>

      <button type="submit">Sign Up</button>
      <p>
        <Link to="/">Back to Login</Link>
      </p>
    </form>
    </div>
  );
}