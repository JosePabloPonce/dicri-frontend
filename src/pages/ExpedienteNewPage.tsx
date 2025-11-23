import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";

export const ExpedienteNewPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const codigo = (form.elements.namedItem("codigo") as HTMLInputElement)
      .value;
    const fechaRegistro = (
      form.elements.namedItem("fechaRegistro") as HTMLInputElement
    ).value;

    try {
      const data = await apiFetch("/expedientes", {
        method: "POST",
        body: JSON.stringify({ codigo, fechaRegistro }),
      });

      navigate(`/expedientes/${data.id}`);
    } catch (err) {
      alert("Error al crear expediente");
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Nuevo expediente</h3>

      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Código DICRI</label>
          <input name="codigo" type="text" className="form-control" required />
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de registro</label>
          <input
            name="fechaRegistro"
            type="date"
            className="form-control"
            required
          />
        </div>

        <button className="btn btn-primary">Guardar</button>
      </form>
    </div>
  );
};
