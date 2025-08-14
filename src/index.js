import ReactDOM from "react-dom/client";
import Timeline from "./features/timeline/presentation/Timeline.js";
import React from "react";
import "./app.css";

function App() {
  return (
    <div>
      <Timeline />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
