import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import Axios from "axios";
import RoutesApp from "./routes";

// Configuración de Axios antes de renderizar la aplicación
Axios.defaults.baseURL = "https://api-sandbox.factus.com.co";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <RoutesApp />
    </Router>
  </React.StrictMode>
);
