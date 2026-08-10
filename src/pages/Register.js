import { useState } from "react";

function Register({ onRegister, goToLogin }) {

  const [role, setRole] = useState("user");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    city: "",
    organizationName: "",
    registrationNumber: "",
    contactPerson: "",
    foodCapacity: "",
    website: ""
  });

  const updateField = (field, value) => {
    setForm({
      ...form,
      [field]: value
    });
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("Please fill all required fields.");
      return;
    }

    onRegister({
      name:
        role === "ngo" ||
        role === "restaurant" ||
        role === "marriage"
          ? form.organizationName || form.name
          : form.name,

      email: form.email,
      role
    });
  };

  return (
    <div className="register-page">

      <div className="register-header">
        <div className="brand-logo">
          🍲 FoodConnect
        </div>

        <button onClick={goToLogin} className="back-login">
          Already have an account? <b>Login</b>
        </button>
      </div>

      <div className="register-container">

        <div className="register-title">
          <span>JOIN THE MOVEMENT</span>

          <h1>Create your account</h1>

          <p>
            Choose your role and start making an impact today.
          </p>
        </div>

        <div className="role-cards">

          <button
            className={role === "user" ? "role-card selected" : "role-card"}
            onClick={() => setRole("user")}
          >
            <span>👤</span>
            <strong>Normal User</strong>
            <small>Buy affordable surplus food</small>
          </button>

          <button
            className={
              role === "restaurant"
                ? "role-card selected"
                : "role-card"
            }
            onClick={() => setRole("restaurant")}
          >
            <span>🍽️</span>
            <strong>Restaurant</strong>
            <small>Sell or donate leftover food</small>
          </button>

          <button
            className={
              role === "marriage"
                ? "role-card selected"
                : "role-card"
            }
            onClick={() => setRole("marriage")}
          >
            <span>💍</span>
            <strong>Marriage Lawn</strong>
            <small>List event surplus food</small>
          </button>

          <button
            className={role === "ngo" ? "role-card selected" : "role-card"}
            onClick={() => setRole("ngo")}
          >
            <span>🤝</span>
            <strong>NGO</strong>
            <small>Collect food for communities</small>
          </button>

        </div>

        <form className="register-form" onSubmit={submitForm}>

          <div className="form-heading">
            <h2>
              {role === "ngo"
                ? "NGO Registration"
                : role === "restaurant"
                ? "Restaurant Registration"
                : role === "marriage"
                ? "Marriage Lawn Registration"
                : "Personal Registration"}
            </h2>

            <p>
              Fields marked with * are required.
            </p>
          </div>

          {role === "ngo" && (
            <>
              <div className="form-section">
                <h3>🏢 Organization Details</h3>
              </div>

              <div className="input-grid">

                <div className="input-group">
                  <label>NGO Name *</label>
                  <input
                    required
                    placeholder="Enter registered NGO name"
                    value={form.organizationName}
                    onChange={(e) =>
                      updateField("organizationName", e.target.value)
                    }
                  />
                </div>

                <div className="input-group">
                  <label>NGO Registration Number *</label>
                  <input
                    required
                    placeholder="Registration / Trust number"
                    value={form.registrationNumber}
                    onChange={(e) =>
                      updateField(
                        "registrationNumber",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="input-group">
                  <label>Contact Person *</label>
                  <input
                    required
                    placeholder="Authorized person's name"
                    value={form.contactPerson}
                    onChange={(e) =>
                      updateField("contactPerson", e.target.value)
                    }
                  />
                </div>

                <div className="input-group">
                  <label>NGO Website</label>
                  <input
                    placeholder="https://yourngo.org"
                    value={form.website}
                    onChange={(e) =>
                      updateField("website", e.target.value)
                    }
                  />
                </div>

              </div>
            </>
          )}

          {(role === "restaurant" || role === "marriage") && (
            <>
              <div className="form-section">
                <h3>🏢 Business Details</h3>
              </div>

              <div className="input-grid">

                <div className="input-group">
                  <label>
                    {role === "restaurant"
                      ? "Restaurant Name *"
                      : "Marriage Lawn Name *"}
                  </label>

                  <input
                    required
                    placeholder="Enter organization name"
                    value={form.organizationName}
                    onChange={(e) =>
                      updateField(
                        "organizationName",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="input-group">
                  <label>Owner / Manager Name *</label>

                  <input
                    required
                    placeholder="Enter name"
                    value={form.contactPerson}
                    onChange={(e) =>
                      updateField("contactPerson", e.target.value)
                    }
                  />
                </div>

              </div>
            </>
          )}

          <div className="form-section">
            <h3>👤 Contact Information</h3>
          </div>

          <div className="input-grid">

            {role === "user" && (
              <div className="input-group">
                <label>Full Name *</label>

                <input
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                />
              </div>
            )}

            <div className="input-group">
              <label>Email Address *</label>

              <input
                required
                type="email"
                placeholder="example@email.com"
                value={form.email}
                onChange={(e) =>
                  updateField("email", e.target.value)
                }
              />
            </div>

            <div className="input-group">
              <label>Phone Number *</label>

              <input
                required
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(e) =>
                  updateField("phone", e.target.value)
                }
              />
            </div>

            <div className="input-group">
              <label>Password *</label>

              <input
                required
                type="password"
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) =>
                  updateField("password", e.target.value)
                }
              />
            </div>

          </div>

          <div className="form-section">
            <h3>📍 Location Details</h3>
          </div>

          <div className="input-grid">

            <div className="input-group full">
              <label>Address *</label>

              <textarea
                required
                placeholder="Enter complete address"
                value={form.address}
                onChange={(e) =>
                  updateField("address", e.target.value)
                }
              />
            </div>

            <div className="input-group">
              <label>City *</label>

              <input
                required
                placeholder="Enter city"
                value={form.city}
                onChange={(e) =>
                  updateField("city", e.target.value)
                }
              />
            </div>

            {role === "ngo" && (
              <div className="input-group">
                <label>Approx. Food Capacity</label>

                <input
                  type="number"
                  placeholder="Meals you can receive"
                  value={form.foodCapacity}
                  onChange={(e) =>
                    updateField("foodCapacity", e.target.value)
                  }
                />
              </div>
            )}

          </div>

          <label className="terms">
            <input type="checkbox" required />
            I agree to the Terms & Conditions and Privacy Policy.
          </label>

          <button className="create-btn">
            Create {role === "ngo" ? "NGO" : ""} Account →
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;