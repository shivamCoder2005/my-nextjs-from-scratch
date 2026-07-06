import React, { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Custom React SSR From Scratch"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      console.log("btn cliked");
      setCount(count + 1);
    }
  }, "Count: ", count));
}