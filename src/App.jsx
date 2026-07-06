import React, { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Custom React SSR From Scratch</h1>
      <button
        onClick={() => {
          console.log("btn cliked");
          setCount(count + 1);
        }}
      >
        Count: {count}
      </button>
    </div>
  );
}
