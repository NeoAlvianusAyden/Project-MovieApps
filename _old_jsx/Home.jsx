import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import ExploreContainer from "../components/ExploreContainer";
import "./Tab1.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const buttonEnter = () => {
    // console.log("a");
    // navigate("/home");
    navigate("/Store", { replace: true, state: { id: 1, name: "Toko Saya" } });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Halaman Page</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div>
          Click to enter
          <br />
          <button onClick={(e) => buttonEnter(e)}>Enter</button>
        </div>

        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Home page</IonTitle>
          </IonToolbar>
        </IonHeader>

        <ExploreContainer name="Home page" />
      </IonContent>
    </IonPage>
  );
};

export default Home;
