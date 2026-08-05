import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.css";
import "./styles/home.css";
import "./styles/editorial.css";
import "./styles/cinematic.css";
import "./styles/story.css";
import "./styles/budget.css";
import "./styles/couple-case.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
