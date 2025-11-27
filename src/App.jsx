import { useState } from "react";
import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

function App() {
    const [crash, setCrash] = useState(false);
    
    return (
        <div>
            <button onClick={() => setCrash(true)}>Crash Component</button>
            <ErrorBoundary>
                <BuggyComponent crash={crash} />
            </ErrorBoundary>
        </div>
    );
}

export default App;