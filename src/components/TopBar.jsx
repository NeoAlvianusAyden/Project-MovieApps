import { IonButton, IonButtons, IonHeader, IonIcon, IonTitle, IonToolbar } from "@ionic/react";
import { arrowBackOutline } from "ionicons/icons";
import { useNavigate } from "react-router-dom";
import "./TopBar.css";

/*
 * Props:
 * - title: judul halaman
 * - backTo: (opsional) path tujuan tombol kembali
 * - rightIcon: (opsional) ikon di sebelah kanan
 * - onRightClick: (opsional) fungsi saat ikon kanan ditekan
 */
const TopBar = ({ title, backTo, rightIcon, onRightClick }) => {
  const navigate = useNavigate();

  return (
    <IonHeader className="ion-no-border">
      <IonToolbar className="top-bar">
        {backTo && (
          <IonButtons slot="start">
            <IonButton onClick={() => navigate(backTo, { replace: true })}>
              <IonIcon slot="icon-only" icon={arrowBackOutline} />
            </IonButton>
          </IonButtons>
        )}

        <IonTitle>{title}</IonTitle>

        {rightIcon && (
          <IonButtons slot="end">
            <IonButton onClick={onRightClick}>
              <IonIcon slot="icon-only" icon={rightIcon} />
            </IonButton>
          </IonButtons>
        )}
      </IonToolbar>
    </IonHeader>
  );
};

export default TopBar;
