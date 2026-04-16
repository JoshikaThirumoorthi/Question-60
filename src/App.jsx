import React, { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("#ffffff");

  // Generate random HEX color
  const generateColor = () => {
    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

    setColor(randomColor);

    // Apply to body
    document.body.style.backgroundColor = randomColor;
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Background Color Generator</h2>

        <button onClick={generateColor}>Change Color</button>

        <p className="color-code">{color}</p>
      </div>
    </div>
  );
}

export default App;