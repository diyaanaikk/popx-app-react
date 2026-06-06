import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [agency, setAgency] = useState("yes");

  return (
    <div className="page register-page">
      <h1>
        Create your
        <br />
        PopX account
      </h1>

      <div className="form-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Phone number*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Email address*</label>
        <input type="email" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Password *</label>
        <input type="password" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label>Company name</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="agency-section">
        <p>Are you an Agency?*</p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={agency === "yes"}
              onChange={() => setAgency("yes")}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              checked={agency === "no"}
              onChange={() => setAgency("no")}
            />
            No
          </label>
        </div>
      </div>

      <button
        className="primary-btn register-btn"
        onClick={() => navigate("/account")}
      >
        Create Account
      </button>
    </div>
  );
}

export default Register;