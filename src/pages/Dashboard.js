import { useState } from "react";

function Dashboard({ user, logout, goHome }) {

  const [showAddFood, setShowAddFood] = useState(false);

  return (
    <div className="dashboard-page">

      <nav className="dashboard-nav">

        <div className="nav-logo">
          🍲 FoodConnect
        </div>

        <div>
          <button onClick={goHome}>
            Home
          </button>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </nav>

      <main className="dashboard">

        <div className="dashboard-welcome">

          <div>
            <span>DASHBOARD</span>

            <h1>
              Hello, {user.name} 👋
            </h1>

            <p>
              Manage your FoodConnect activity.
            </p>
          </div>

          <div className="user-role">
            {user.role === "ngo"
              ? "🤝 NGO"
              : user.role === "restaurant"
              ? "🍽️ Restaurant"
              : user.role === "marriage"
              ? "💍 Marriage Lawn"
              : "👤 User"}
          </div>

        </div>

        {user.role === "restaurant" ||
        user.role === "marriage" ? (

          <>
            <div className="dashboard-actions">

              <button
                className="big-action"
                onClick={() => setShowAddFood(true)}
              >
                <span>🍱</span>
                <strong>Add Surplus Food</strong>
                <small>
                  List your leftover food
                </small>
              </button>

              <button className="big-action">
                <span>📦</span>
                <strong>Active Listings</strong>
                <small>
                  Manage your food listings
                </small>
              </button>

              <button className="big-action">
                <span>📊</span>
                <strong>Impact</strong>
                <small>
                  View meals saved
                </small>
              </button>

            </div>

            {showAddFood && (
              <AddFoodForm
                close={() => setShowAddFood(false)}
              />
            )}
          </>

        ) : user.role === "ngo" ? (

          <div className="ngo-dashboard">

            <div className="stat-card">
              <span>🍱</span>
              <strong>248</strong>
              <p>Meals Received</p>
            </div>

            <div className="stat-card">
              <span>❤️</span>
              <strong>186</strong>
              <p>People Helped</p>
            </div>

            <div className="stat-card">
              <span>🤝</span>
              <strong>12</strong>
              <p>Active Partners</p>
            </div>

          </div>

        ) : (

          <div className="user-dashboard">

            <div className="stat-card">
              <span>🍱</span>
              <strong>8</strong>
              <p>Meals Purchased</p>
            </div>

            <div className="stat-card">
              <span>🌱</span>
              <strong>12kg</strong>
              <p>Food Waste Avoided</p>
            </div>

            <div className="stat-card">
              <span>💰</span>
              <strong>₹540</strong>
              <p>Money Saved</p>
            </div>

          </div>

        )}

      </main>

    </div>
  );
}


function AddFoodForm({ close }) {

  const [food, setFood] = useState({
    name: "",
    quantity: "",
    price: "",
    pickup: "",
    expiry: "",
    category: ""
  });

  const submit = (e) => {
    e.preventDefault();

    alert("Food listing created successfully!");

    close();
  };

  return (
    <div className="modal-overlay">

      <form
        className="food-form"
        onSubmit={submit}
      >

        <button
          type="button"
          className="close-modal"
          onClick={close}
        >
          ×
        </button>

        <h2>Add Surplus Food 🍱</h2>

        <p>
          Tell people what food is available.
        </p>

        <label>Food Name *</label>

        <input
          required
          placeholder="e.g. Veg Biryani"
          value={food.name}
          onChange={(e) =>
            setFood({
              ...food,
              name: e.target.value
            })
          }
        />

        <label>Category *</label>

        <select
          required
          value={food.category}
          onChange={(e) =>
            setFood({
              ...food,
              category: e.target.value
            })
          }
        >
          <option value="">Select category</option>
          <option>North Indian</option>
          <option>South Indian</option>
          <option>Biryani</option>
          <option>Chinese</option>
          <option>Snacks</option>
          <option>Dessert</option>
        </select>

        <label>Available Meals *</label>

        <input
          required
          type="number"
          placeholder="Number of meals"
          value={food.quantity}
          onChange={(e) =>
            setFood({
              ...food,
              quantity: e.target.value
            })
          }
        />

        <label>Price per Meal ₹ *</label>

        <input
          required
          type="number"
          placeholder="Affordable price"
          value={food.price}
          onChange={(e) =>
            setFood({
              ...food,
              price: e.target.value
            })
          }
        />

        <label>Pickup Time *</label>

        <input
          required
          type="datetime-local"
          value={food.pickup}
          onChange={(e) =>
            setFood({
              ...food,
              pickup: e.target.value
            })
          }
        />

        <button className="create-btn">
          Publish Food Listing
        </button>

      </form>

    </div>
  );
}

export default Dashboard;