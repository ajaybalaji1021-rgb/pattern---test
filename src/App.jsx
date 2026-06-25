import React from "react";
import Pattern from "./Pattern.jsx";
import StarryBackground from "./components/StarryBackground.jsx";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* Dynamic Starry Canvas backdrop */}
      <StarryBackground />
      
      {/* Title Header */}
      <header className="app-header">
        <h1>🌌 Star Pattern Playground</h1>
        <p className="app-subtitle">
          Learn JavaScript structure by editing live code under a falling-star night sky
        </p>
      </header>
      
      {/* Main Workspace */}
      <main className="app-main">
        <Pattern />
      </main>
    </div>
  );
}

export default App;
