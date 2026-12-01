import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { filmOutline } from "ionicons/icons";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = () => {
    if (username.trim() === "" || password.trim() === "") {
      setErrorMessage("Username/email dan password wajib diisi.");
      return;
    }

    setErrorMessage("");
    navigate("/home", { replace: true });
  };

  return (
    <div className="login-wrapper">
      <div className="login-logo">
        <div className="login-logo-icon">
          <IonIcon icon={filmOutline} />
        </div>

        <h1>
          Movie<span>List</span>
        </h1>
      </div>

      <div className="login-card">
        <h2>Welcome Back</h2>

        <p className="login-subtitle">Masuk untuk melanjutkan ke MovieList</p>

        <div className="login-input">
          <label htmlFor="username">Username atau Email</label>
          <input id="username" type="text" placeholder="Masukkan username atau email" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        <div className="login-input">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Masukkan password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {errorMessage && <p className="login-error">{errorMessage}</p>}

        <button className="login-button" onClick={handleLogin}>
          Login
        </button>

        <p className="login-help">
          Don't have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
