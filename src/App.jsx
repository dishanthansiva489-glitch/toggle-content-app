import { useState } from "react";
import "./App.css";

function App() {
  const [showContent, setShowContent] = useState(false);

  const toggleHandler = () => {
    setShowContent(!showContent);
  };

  return (
    <div className="app">
      <h1>Conditional Rendering App</h1>

      <button onClick={toggleHandler}>
        Toggle Content
      </button>

      {/* Conditional Rendering */}
      {showContent ? (
        <div className="content">
          <p>This content displayed conditionally 🎉</p>
        </div>
      ) : null}
    </div>
  );
}

export default App;
