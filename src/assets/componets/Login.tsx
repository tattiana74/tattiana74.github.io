import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, userForm } from "../../schemas/login";
import { useState } from "react";
import axios from "axios";
import Loader from "./loader";

function Login() {
  const [Valide, setValidate] = useState(false);
  const [Loadin, setLoadin] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<userForm>({
    resolver: zodResolver(loginSchema),
  });
  
  const onSubmit = async (data: userForm) => {
    const { identificacion, password } = data;
    try {
      setLoadin(true);
      const response = await axios.post("/oauth/token", {
        grant_type: "password",
        client_id: "9e309779-b7e0-44c7-a853-4976c2ec81f5",
        client_secret: "I2mZnSVgEXowuVJXITGxsfQzz3CrEBtWEWiI297i",
        username: identificacion,
        password: password,
      });

      if (response.data.access_token) {
        sessionStorage.setItem("token", response.data.access_token);
        window.location.href = "/form";
      }
      console.log(response.data);
      setLoadin(false);
    } catch (error) {
      setLoadin(false);
      console.log(error);
      return setValidate(true);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <img
              alt="Factus Logo"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3qyTW8s6UfaD4vVMLkLR7kgq7r3v_FOkjPg&s"
              className="logo"
            />
          </div>
          <h1 className="app-title">Factus APP</h1>
          <p className="app-subtitle">Gestiona tus facturas de manera eficiente</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="identificacion" className="form-label">
              <i className="icon-email"></i>
              Correo Electrónico
            </label>
            <input
              {...register("identificacion")}
              type="text"
              id="identificacion"
              className="form-input"
              placeholder="Ingresa tu correo electrónico"
              autoComplete="email"
            />
            {errors.identificacion && (
              <span className="error-message">{errors.identificacion.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <i className="icon-lock"></i>
              Contraseña
            </label>
            <input
              {...register("password")}
              type="password"
              id="password"
              className="form-input"
              placeholder="Ingresa tu contraseña"
              autoComplete="current-password"
            />
            {errors.password && (
              <span className="error-message">{errors.password.message}</span>
            )}
          </div>


          <button type="submit" className="login-button" disabled={Loadin}>
            {Loadin ? (
              <>
                <Loader />
                <span>Iniciando sesión...</span>
              </>
            ) : (
              <>
                <i className="icon-login"></i>
                <span>Iniciar Sesión</span>
              </>
            )}
          </button>

          {Valide && (
            <div className="error-alert">
              <div className="error-icon">⚠️</div>
              <div className="error-content">
                <strong>Error de autenticación</strong>
                <p>Los datos ingresados son incorrectos. Por favor, verifica e intenta nuevamente.</p>
              </div>
            </div>
          )}
        </form>

        <div className="login-footer">
          <p>© 2024 Factus APP. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
