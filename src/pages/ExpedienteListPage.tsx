import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiFetch } from "../api";

interface Expediente {
  id: number;
  codigo: string;
  fechaRegistro: string;
  tecnico: string;
  estado: string;
}

export const ExpedientesListPage = () => {
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);

  useEffect(() => {
    apiFetch("/expedientes")
      .then(setExpedientes)
      .catch(() => alert("Error al cargar expedientes"));
  }, []);

  const getEstadoBadgeClass = (estado: string) => {
    switch (estado) {
      case "EN_REGISTRO":
        return "badge bg-secondary";
      case "EN_REVISION":
        return "badge bg-warning";
      case "APROBADO":
        return "badge bg-success";
      case "RECHAZADO":
        return "badge bg-danger";
      default:
        return "badge bg-dark";
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Expedientes DICRI</h3>
        <Link to="/expedientes/nuevo" className="btn btn-success">
          Nuevo expediente
        </Link>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Código</th>
            <th>Fecha</th>
            <th>Técnico</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {expedientes.map((e) => (
            <tr key={e.id}>
              <td>{e.codigo}</td>
              <td>{new Date(e.fechaRegistro).toLocaleDateString()}</td>
              <td>{e.tecnico}</td>
              <td>
                <span className={getEstadoBadgeClass(e.estado)}>
                  {e.estado}
                </span>
              </td>
              <td>
                <Link
                  className="btn btn-primary btn-sm"
                  to={`/expedientes/${e.id}`}
                >
                  Ver
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
