import { useState, useEffect } from "react";
import "./App.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Fetching initial data...");
    setCount(10); // simulated fetch
  }, []);

  return (
    <div className="container">
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(count * 2)}>Double</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}