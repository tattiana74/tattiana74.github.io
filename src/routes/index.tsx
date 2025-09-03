import { Routes, Route, Outlet,  } from "react-router-dom";
import Login from "../assets/componets/Login";
import FacturaListado from "../assets/componets/ListFacture";
import FormWrapper from "../assets/componets/FormWrapper";
import Container from "../assets/layouts/container";
import "../index.css";

      export default function RoutesApp() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        element={
          <Container>
            <Outlet />
          </Container>
        }
      >
        <Route path="/list" element={<FacturaListado />} />
        <Route path="/form" element={<FormWrapper />} />
      </Route>
    </Routes>
  );
}


