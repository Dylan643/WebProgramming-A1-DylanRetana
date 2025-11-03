// Dylan Retana (ID: 467710)
// SODV2201 - Assignment 1 (Frontend / React)
// index.js: React entry point
// Reference: React docs https://react.dev/ | ReactDOM rendering https://react.dev/reference/react-dom/client/createRoot

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
