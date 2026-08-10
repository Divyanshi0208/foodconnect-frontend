import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";

function Home({ user, logout, openDashboard }) {

  const foods = [
    {
      id: 1,
      name: "Paneer Butter Masala + Naan",
      seller: "Spice Garden Restaurant",
      quantity: "15 meals",
      price: 79,
      originalPrice: 180,
      distance: "1.2 km",
      emoji: "🍛"
    },
    {
      id: 2,
      name: "Veg Biryani",
      seller: "Royal Banquet Hall",
      quantity: "22 meals",
      price: 59,
      originalPrice: 150,
      distance: "2.4 km",
      emoji: "🍚"
    },
    {
      id: 3,
      name: "Chole Bhature",
      seller: "Delhi Darbar",
      quantity: "10 meals",
      price: 49,
      originalPrice: 120,
      distance: "3.1 km",
      emoji: "🥘"
    },
    {
      id: 4,
      name: "Mixed Veg Thali",
      seller: "Green Leaf",
      quantity: "18 meals",
      price: 69,
      originalPrice: 160,
      distance: "3.8 km",
      emoji: "🥗"
    }
  ];

  return (
    <div className="home">

      <Navbar
        user={user}
        logout={logout}
        openDashboard={openDashboard}
      />

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            🌱 SAVE FOOD • SAVE MONEY • SAVE LIVES
          </span>

          <h1>
            Great food shouldn't
            <br />
            <span>go to waste.</span>
          </h1>

          <p>
            Discover delicious surplus food from nearby
            restaurants and events at affordable prices.
          </p>

          <div className="search-box">

            <span>📍</span>

            <input
              placeholder="Search your location"
            />

            <button>
              Find Food
            </button>

          </div>

        </div>

      </section>

      <section className="categories">

        <div className="section-heading">

          <div>
            <span>EXPLORE</span>
            <h2>What are you looking for?</h2>
          </div>

        </div>

        <div className="category-grid">

          <div className="category">
            <span>🍽️</span>
            <strong>Restaurants</strong>
            <small>Fresh surplus meals</small>
          </div>

          <div className="category">
            <span>💍</span>
            <strong>Marriage Events</strong>
            <small>Event surplus food</small>
          </div>

          <div className="category">
            <span>🤝</span>
            <strong>NGOs</strong>
            <small>Support communities</small>
          </div>

          <div className="category">
            <span>🌱</span>
            <strong>Free Food</strong>
            <small>Donated meals</small>
          </div>

        </div>

      </section>

      <section className="food-section">

        <div className="section-heading">

          <div>
            <span>NEAR YOU</span>
            <h2>Fresh surplus food</h2>
          </div>

        </div>

        <div className="food-grid">

          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Home;