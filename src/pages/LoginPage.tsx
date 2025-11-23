import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";

export const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const username = (form.elements.namedItem("username") as HTMLInputElement)
      .value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("rolId", String(data.rolId));

      navigate("/expedientes");
    } catch (err) {
      console.error(err);
      alert("Usuario o contraseña inválidos");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h3 className="text-center mb-4">Ingreso al Sistema DICRI</h3>

      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            name="username"
            type="text"
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            name="password"
            type="password"
            className="form-control"
            required
          />
        </div>

        <button className="btn btn-primary w-100">Ingresar</button>
      </form>
    </div>
  );
};
