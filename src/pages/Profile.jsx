import { useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { logOutOutline, personCircleOutline } from "ionicons/icons";

import TopBar from "../components/TopBar";
import BottomButtonBar from "../components/BottomButtonBar";

import "./Profile.css";

// Data contoh untuk tampilan saja
const account = {
  name: "Movie Lover",
  email: "movielover@example.com",
  username: "movie_lover",
  memberSince: "January 2026",
};

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  return (
    <div className="profile-page-wrapper">
      <TopBar title="My Profile" backTo="/home" />

      <div className="profile-page">
        <div className="profile-avatar">
          <IonIcon icon={personCircleOutline} />
        </div>

        <h2 className="profile-name">{account.name}</h2>
        <p className="profile-email">{account.email}</p>

        <section className="profile-info">
          <h3>Informasi Akun</h3>

          <div className="profile-info-row">
            <span>Username</span>
            <strong>{account.username}</strong>
          </div>

          <div className="profile-info-row">
            <span>Email</span>
            <strong>{account.email}</strong>
          </div>

          <div className="profile-info-row">
            <span>Member Since</span>
            <strong>{account.memberSince}</strong>
          </div>
        </section>

        <button className="profile-logout-button" type="button" onClick={handleLogout}>
          <IonIcon icon={logOutOutline} />
          <span>Logout</span>
        </button>

        <div className="profile-bottom-space" />
      </div>

      <BottomButtonBar active="profile" />
    </div>
  );
};

export default Profile;
