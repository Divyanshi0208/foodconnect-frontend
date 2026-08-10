function Navbar({ user, logout, openDashboard }) {

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <span>🍲</span>
        <strong>FoodConnect</strong>
      </div>

      <div className="nav-links">

        <a href="#home">Home</a>
        <a href="#food">Find Food</a>
        <a href="#how">How it works</a>
        <a href="#impact">Our Impact</a>

      </div>

      <div className="nav-right">

        <button
          className="dashboard-btn"
          onClick={openDashboard}
        >
          👤 {user.name}
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;