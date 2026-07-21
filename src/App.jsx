import React from "react";
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("");

  return (
    <div className="container" style={{background: color, height: "100vh"}}>
      <div className="card">
        <h1>Smart Counter</h1>

        <h2>{count}</h2>

        <h3>{count % 2 === 0 ? "Even Number" : "Odd Number"}</h3>

        <button onClick={() => count < 20 && setCount(count + 1)}>
          Increment
        </button>

        <button onClick={() => count > 0 && setCount(count - 1)}>
          Decrement
        </button>

        <br /><br />

        <button onClick={() => setCount(count + 5 > 20 ? 20 : count + 5)}>
          Increase by 5
        </button>

        <button onClick={() => setCount(count - 5 < 0 ? 0 : count - 5)}>
          Decrease by 5
        </button>

        <br /><br />

        <button onClick={() => setCount(0)}>Reset</button>

        <button onClick={() => setCount(Math.floor(Math.random() * 21))}>
          Random Number
        </button>

        <br /><br />

        

        <button onClick={() => setColor("blue")}>Blue</button>

        <button onClick={() => setColor("red")}>Red</button>

        <button onClick={() => setColor("green")}>Green</button>

      </div>
    </div>
  );
}

export default App;