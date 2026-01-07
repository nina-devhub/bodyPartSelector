import { useState } from "react";

import Header from "./Header.tsx";
import BodyParts from "./Bodyparts.tsx";
import Footer from "./Footer.tsx";

import styles from "./styles/Bodyparts.module.scss";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [bodyParts, setBodyParts] = useState<string[]>([]);

  return (
    <div className={styles.injuredBodyparts}>
      <Header/>
      <BodyParts bodyParts={bodyParts} setBodyParts={setBodyParts}/>
      <Footer bodyParts={bodyParts}/>
    </div>
  );
}

export default App;
