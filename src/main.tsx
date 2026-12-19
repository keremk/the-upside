import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.tsx";
import "./fonts.css";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

if (root.dataset.prerender === "true") hydrateRoot(root, app);
else createRoot(root).render(app);
