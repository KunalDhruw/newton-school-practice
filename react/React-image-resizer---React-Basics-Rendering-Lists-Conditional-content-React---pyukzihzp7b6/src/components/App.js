import React, { useState } from "react";
import "../styles/App.css";
import image from "../image.jpeg";

const App = () => {
  const [height, setHeight] = useState(320);
  const [width, setWidth] = useState(320);

  const handleHeightChange = (e) => {
    let value = e.target.value;
    if (value < 100) {
      value = 100;
    }
    if (value > 800) {
      value = 800;
    }
    setHeight(value);
  };

  const handleWidthChange = (e) => {
    let value = e.target.value;
    if (value < 100) {
      value = 100;
    }
    if (value > 800) {
      value = 800;
    }
    setWidth(value);
  };

  return (
    <div id="main">
      <img
        id="resizable-img"
        src={image}
        alt="image"
        style={{ height: `${height}px`, width: `${width}px` }}
      />
      <br />
      <label>Height:</label>
      <input
        id="height-slider"
        type="range"
        min="100"
        max="800"
        value={height}
        onChange={handleHeightChange}
      />
      <br />
      <label>Width:</label>
      <input
        id="width-slider"
        type="range"
        min="100"
        max="800"
        value={width}
        onChange={handleWidthChange}
      />
    </div>
  );
};

export default App;
