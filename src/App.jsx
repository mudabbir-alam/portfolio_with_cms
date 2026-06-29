import React, { useEffect } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import { doc, getDocFromServer } from "firebase/firestore";
import { hideOfflineToast, showOfflineToast } from "./admin/services/onlineStatus";
import { db } from "./admin/services/firebase";

function App() {
  async function checkOnline() {
    try {
      const ref = doc(db, "settings", "onlineStatus");
      await getDocFromServer(ref);
      hideOfflineToast();
    } catch (error) {
      showOfflineToast();
    }
  }
  useEffect(() => {
    window.addEventListener("online", checkOnline);
    window.addEventListener("offline", showOfflineToast);
    const interval = setInterval(() => {
      checkOnline();
    }, 4000);

    return () => {
          window.removeEventListener("online", checkOnline);
          window.removeEventListener("offline", showOfflineToast);
          clearInterval(interval);
        }
  }, []);

  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
