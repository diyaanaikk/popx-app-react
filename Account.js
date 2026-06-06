import profile from "../assets/profile.jpg";

function Account() {
  return (
    <div className="account-page">
      <div className="header">
        <h3>Account Settings</h3>
      </div>

      <div className="profile-section">
        <img
          src={profile}
          alt="profile"
          className="profile-image"
        />

        <div>
          <h4>Marry Doe</h4>
          <p>Marry@Gmail.Com</p>
        </div>
      </div>

      <p className="description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
        Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
        Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      <hr />
    </div>
  );
}

export default Account;