function Footer() {

  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-brand">

          <h2>🍲 FoodConnect</h2>

          <p>
            Connecting surplus food with people
            and communities that need it.
          </p>

          <div className="socials">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
          </div>

        </div>

        <div>
          <h4>For Users</h4>
          <a>Find Food</a>
          <a>My Orders</a>
          <a>Saved Food</a>
        </div>

        <div>
          <h4>For Partners</h4>
          <a>Restaurants</a>
          <a>Marriage Lawns</a>
          <a>NGOs</a>
        </div>

        <div>
          <h4>Company</h4>
          <a>About Us</a>
          <a>Contact</a>
          <a>Privacy Policy</a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 FoodConnect. Built to reduce food waste.
      </div>

    </footer>
  );
}

export default Footer;