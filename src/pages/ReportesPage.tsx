import { useState } from "react";
import { apiFetch } from "../api";

interface ReporteExpediente {
  id: number;
  codigo: string;
  fechaRegistro: string;
  estado: string;
  tecnico: string;
}

export const ReportesPage = () => {
  const [resultados, setResultados] = useState<ReporteExpediente[]>([]);
  const total = resultados.length;
  const totalAprobados = resultados.filter(
    (r) => r.estado === "APROBADO"
  ).length;
  const totalRechazados = resultados.filter(
    (r) => r.estado === "RECHAZADO"
  ).length;
  const totalEnRevision = resultados.filter(
    (r) => r.estado === "EN_REVISION"
  ).length;
  const totalEnRegistro = resultados.filter(
    (r) => r.estado === "EN_REGISTRO"
  ).length;

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fechaInicio = (
      form.elements.namedItem("fechaInicio") as HTMLInputElement
    ).value;
    const fechaFin = (form.elements.namedItem("fechaFin") as HTMLInputElement)
      .value;
    const estado = (form.elements.namedItem("estado") as HTMLSelectElement)
      .value;

    const params = new URLSearchParams();
    if (fechaInicio) params.append("fechaInicio", fechaInicio);
    if (fechaFin) params.append("fechaFin", fechaFin);
    if (estado) params.append("estado", estado);

    const data = await apiFetch(`/reportes?${params.toString()}`);
    setResultados(data);
  };

  return (
    <div>
      <h3>Reportes y estadísticas</h3>

      <form className="row g-3 mt-2" onSubmit={handleBuscar}>
        <div className="col-md-3">
          <label className="form-label">Fecha inicio</label>
          <input name="fechaInicio" type="date" className="form-control" />
        </div>
        <div className="col-md-3">
          <label className="form-label">Fecha fin</label>
          <input name="fechaFin" type="date" className="form-control" />
        </div>
        <div className="col-md-3">
          <label className="form-label">Estado</label>
          <select name="estado" className="form-select">
            <option value="">Todos</option>
            <option value="EN_REGISTRO">En registro</option>
            <option value="EN_REVISION">En revisión</option>
            <option value="APROBADO">Aprobado</option>
            <option value="RECHAZADO">Rechazado</option>
          </select>
        </div>
        <div className="col-md-3 d-flex align-items-end">
          <button className="btn btn-primary w-100">Buscar</button>
        </div>
      </form>
      {resultados.length > 0 && (
        <div className="mt-3">
          <h5>Resumen</h5>
          <ul>
            <li>Total de expedientes: {total}</li>
            <li>En registro: {totalEnRegistro}</li>
            <li>En revisión: {totalEnRevision}</li>
            <li>Aprobados: {totalAprobados}</li>
            <li>Rechazados: {totalRechazados}</li>
          </ul>
        </div>
      )}

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Código</th>
            <th>Fecha</th>
            <th>Técnico</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((r) => (
            <tr key={r.id}>
              <td>{r.codigo}</td>
              <td>{new Date(r.fechaRegistro).toLocaleDateString()}</td>
              <td>{r.tecnico}</td>
              <td>{r.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
