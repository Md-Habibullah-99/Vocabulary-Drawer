import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* basename makes "/vocab_draw" the app's effective root: every
        route defined in App.jsx (e.g. "/", "/add-words") is served
        under this prefix, and every <Link>/navigate("/") call resolves
        against it automatically — no need to hardcode "/vocab_draw"
        anywhere else in the app. */}
    <BrowserRouter basename="/vocab_draw">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
