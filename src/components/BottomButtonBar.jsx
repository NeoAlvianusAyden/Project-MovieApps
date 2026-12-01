import { IonIcon } from "@ionic/react";
import { homeOutline, personOutline } from "ionicons/icons";
import { useNavigate } from "react-router-dom";
import "./BottomButtonBar.css";

/*
 * Prop active: "dashboard" | "profile"
 * Tombol yang aktif akan berwarna merah.
 */
const BottomButtonBar = ({ active }) => {
  const navigate = useNavigate();

  const tabs = [
    { key: "dashboard", label: "Dashboard", icon: homeOutline, path: "/home" },
    { key: "profile", label: "Profile", icon: personOutline, path: "/profile" },
  ];

  return (
    <nav className="bottom-bar">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`bottom-bar-item ${active === tab.key ? "active" : ""}`}
          onClick={() => navigate(tab.path, { replace: true })}
        >
          <IonIcon icon={tab.icon} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomButtonBar;
