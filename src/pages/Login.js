import { useState } from "react";

 function Login({ onLogin, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    onLogin({
      name: email.split("@")[0],
      email,
      role
    });
  };

  return (
    <div className="auth-page">

      <div className="auth-left">
        <div className="brand-logo">
          <span>🍲</span> FoodConnect
        </div>

        <div className="hero-auth">
          <p className="small-label">FOOD • PEOPLE • PURPOSE</p>

          <h1>
            Good food
            <br />
            should never go
            <br />
            <span>to waste.</span>
          </h1>

          <p>
            Connect restaurants, marriage lawns, NGOs and people
            to give surplus food a second chance.
          </p>

          <div className="auth-stats">
            <div>
              <strong>12K+</strong>
              <span>Meals Saved</span>
            </div>

            <div>
              <strong>450+</strong>
              <span>Partners</span>
            </div>

            <div>
              <strong>80+</strong>
              <span>NGOs</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">

        <form className="auth-box" onSubmit={handleSubmit}>

          <div className="mobile-logo">
            🍲 FoodConnect
          </div>

          <h2>Welcome back 👋</h2>

          <p className="auth-subtitle">
            Login to continue your food-saving journey.
          </p>

          <label>Login as</label>

          <div className="role-selector">
            <button
              type="button"
              className={role === "user" ? "active" : ""}
              onClick={() => setRole("user")}
            >
              👤 User
            </button>

            <button
              type="button"
              className={role === "restaurant" ? "active" : ""}
              onClick={() => setRole("restaurant")}
            >
              🍽️ Restaurant
            </button>

            <button
              type="button"
              className={role === "ngo" ? "active" : ""}
              onClick={() => setRole("ngo")}
            >
              🤝 NGO
            </button>
          </div>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="forgot-row">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <button type="button" className="forgot">
              Forgot password?
            </button>
          </div>

          <button className="primary-btn">
            Login →
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="google-btn"
            onClick={() => alert("Google login can be connected later.")}
          >
            <span>G</span> Continue with Google
          </button>

          <p className="register-text">
            Don't have an account?
            <button type="button" onClick={goToRegister}>
              Create account
            </button>
          </p>

        </form>
      </div>

    </div>
  );
}

export default Login;