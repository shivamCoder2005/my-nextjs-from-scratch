import { hydrateRoot } from "react-dom/client";
import App from "./dist/App.js";
import React from "react";

hydrateRoot(document.getElementById("root"), React.createElement(App));
