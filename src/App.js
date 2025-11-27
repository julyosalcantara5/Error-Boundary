import { useState } from "react";
import "./App.css";
import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

function App() {
  const [crash, setCrash] = useState(false);

  return (
    <div className="container">
      <h1>Error Boundary Demo</h1>

      <button className="crash-btn" onClick={() => setCrash(true)}>
        Crash Component
      </button>

      <div className="component-box">
        <ErrorBoundary>
          <BuggyComponent crash={crash} />
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default App;