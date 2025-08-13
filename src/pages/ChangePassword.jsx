


 import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import{FaEye, FaEyeSlash} from "react-icons/fa"

export default function ChangePassword() {
  const [newPassword, setNewPassword] = useState("");
  const[confirmPassword, setConfirmPassword]= useState("");
  const[showPassword, setShowPassword]= useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const handleChangePassword = (e) => {
    e.preventDefault();

    if(newPassword!== confirmPassword){
        alert("passwords do not match");
        return;
    }
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = storedUsers.map((u) =>
      u.email === email ? { ...u, password: newPassword } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("Password changed successfully!");
    navigate("/");
  };

  //if (!email) {
    //return <p>Invalid request.</p>;
  //}

  return (
    <div className="container">
    <form onSubmit={handleChangePassword}>
      <h2>Change Password</h2>
      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        required
      />
      <button type="button"
      className="eye-btn"
      onClick={()=> setShowPassword((prev)=> !prev)}>
        {showPass
        word ? <FaEyeSlash/> : <FaEye/>}
      </button>
      <input
        type="password"
        placeholder="Enterconfirm password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
      />
      <button type="submit">Change Password</button>
    </form>
    </div>
  );
}