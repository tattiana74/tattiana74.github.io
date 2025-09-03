import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Form from "./Form";

export default function FormWrapper() {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();
  const accessToken = sessionStorage.getItem("token") || "";

  const handleBackToListado = () => {
    navigate("/list");
  };

  return (
    <div>
      {mensaje && <div className="alert">{mensaje}</div>}
      <Form 
        accessToken={accessToken}
        setMensaje={setMensaje}
        onBackToListado={handleBackToListado}
      />
    </div>
  );
}