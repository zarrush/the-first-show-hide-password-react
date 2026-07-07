import React, { useState } from "react";
import "./styles/style.css";

import { IoMdEye, IoMdEyeOff } from "react-icons/io";

function MyComponent() {
  // States
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Show & Hide Password
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="form-container">

      <h2>Login Form</h2>

      {/* Username */}
      <label htmlFor="username">
        Username
      </label>

      <input
        id="username"
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />


      {/* Password */}
      <label htmlFor="password">
        Password
      </label>

      <div className="password-box">

        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button 
          type="button"
          className="eye-btn"
          onClick={togglePassword}
        >
          {showPassword ? <IoMdEyeOff /> : <IoMdEye />}
        </button>

      </div>


      <button className="submit-btn">
        Submit
      </button>

    </div>
  );
}

export default MyComponent;