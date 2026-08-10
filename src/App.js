import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

function App() {

  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {

    setUser(userData);

    setPage("home");

  };

  const handleLogout = () => {

    setUser(null);

    setPage("login");

  };

  if (!user) {

    if (page === "register") {

      return (
        <Register
          onRegister={handleLogin}
          goToLogin={() => setPage("login")}
        />
      );

    }

    return (
      <Login
        onLogin={handleLogin}
        goToRegister={() => setPage("register")}
      />
    );

  }

  if (page === "dashboard") {

    return (
      <Dashboard
        user={user}
        logout={handleLogout}
        goHome={() => setPage("home")}
      />
    );

  }

  return (
    <Home
      user={user}
      logout={handleLogout}
      openDashboard={() => setPage("dashboard")}
    />
  );
}

export default App;