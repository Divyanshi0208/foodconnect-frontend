function FoodCard({ food }) {

  const discount = Math.round(
    ((food.originalPrice - food.price) /
      food.originalPrice) *
      100
  );

  const orderFood = () => {
    alert(
      `Order request sent for ${food.name} from ${food.seller}`
    );
  };

  return (
    <div className="food-card">

      <div className="food-image">

        <span className="food-emoji">
          {food.emoji}
        </span>

        <span className="discount">
          {discount}% OFF
        </span>

        <button className="heart">
          ♡
        </button>

      </div>

      <div className="food-info">

        <div className="food-title-row">
          <h3>{food.name}</h3>
        </div>

        <p className="seller">
          🍽️ {food.seller}
        </p>

        <div className="food-meta">

          <span>
            📍 {food.distance}
          </span>

          <span>
            🍱 {food.quantity}
          </span>

        </div>

        <div className="food-bottom">

          <div className="price">

            <strong>
              ₹{food.price}
            </strong>

            <del>
              ₹{food.originalPrice}
            </del>

          </div>

          <button
            className="order-btn"
            onClick={orderFood}
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;