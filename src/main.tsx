import React from "react";
import ReactDOM from "react-dom/client";
import { framer } from "framer-plugin";
import App from "./App";
import "./globals.css";

// Make the plugin panel visible. Framer renders our HTML inside the
// right-hand panel; this call sets the panel size and title.
void framer.showUI({
  title: "DGateway",
  position: "top right",
  width: 340,
  height: 560,
  resizable: true,
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
