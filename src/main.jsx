import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { initScrollReveal } from "./utils/scrollReveal.js";

import "./styles/base/reset.css";
import "./styles/base/variables.css";
import "./styles/base/typography.css";
import "./styles/base/global.css";
import "./styles/base/animations.css";
import "./styles/responsive/mobile.css";
import "./styles/responsive/tablet.css";
import "./styles/responsive/desktop.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initScrollReveal();
