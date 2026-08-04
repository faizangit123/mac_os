import React from "react";
import "./App.css";
import MacDock from "./components/MacDock";
import MacNav from "./components/MacNav";
import MacGithub from "./windows/MacGithub";
import MacNote from "./windows/MacNote";
import MacResume from "./windows/MacResume";

const App = () => {
  return (
    <main>
      <MacNav/>
      <MacDock/>
      <MacNote/>
      <MacGithub/>
      {/* <MacResume/> */}
    </main>
  );
};

export default App;