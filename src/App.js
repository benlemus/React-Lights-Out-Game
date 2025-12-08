import React from "react";
import Board from "./Board";
import "./App.css";

/** Simple app that just shows the LightsOut game. */

function App() {
  return (
    <div className="App">
      <h1>Lights Out!</h1>
      <div className="board-container">
        <Board />
      </div>
    </div>
  );
}

export default App;
