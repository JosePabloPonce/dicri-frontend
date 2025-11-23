import { useParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { apiFetch } from "../api";

interface Expediente {
  id: number;
  codigo: string;
  estado: "EN_REGISTRO" | "EN_REVISION" | "APROBADO" | "RECHAZADO" | string;
  fechaRegistro: string;
  justificacionRechazo?: string | null;
}

interface Indicio {
  id: number;
  descripcion: string;
  color: string | null;
  tamano: string | null;
  peso: string | null;
  ubicacion: string | null;
}

interface IndicioForm {
  descripcion: string;
  color: string;
  tamano: string;
  peso: string;
  ubicacion: string;
}

export const ExpedienteDetailPage = () => {
  const { id } = useParams();
  const [expediente, setExpediente] = useState<Expediente | null>(null);
  const [indicios, setIndicios] = useState<Indicio[]>([]);
  const [justificacion, setJustificacion] = useState("");
  const [cargando, setCargando] = useState(false);
  const [nuevoIndicio, setNuevoIndicio] = useState<IndicioForm>({
    descripcion: "",
    color: "",
    tamano: "",
    peso: "",
    ubicacion: "",
  });
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [indicioEditando, setIndicioEditando] = useState<IndicioForm>({
    descripcion: "",
    color: "",
    tamano: "",
    peso: "",
    ubicacion: "",
  });

  const cargarDetalle = useCallback(async () => {
    if (!id) return;
    setCargando(true);
    try {
      const data = await apiFetch(`/expedientes/${id}`);
      setExpediente(data.expediente);
      setIndicios(data.indicios);
      setJustificacion(data.expediente.justificacionRechazo || "");
      setEditandoId(null);
    } catch (err) {
      console.error(err);
      alert("Error al cargar el expediente");
    } finally {
      setCargando(false);
    }
  }, [id]);

  useEffect(() => {
    cargarDetalle();
  }, [cargarDetalle]);

  if (!expediente) {
    if (cargando) return <p>Cargando...</p>;
    return <p>No se encontró el expediente.</p>;
  }

  const puedeAgregarEditarIndicios =
    expediente.estado === "EN_REGISTRO" || expediente.estado === "RECHAZADO";

  const puedeCambiarARevision =
    puedeAgregarEditarIndicios && indicios.length > 0;

  const puedeAprobarRechazar = expediente.estado === "EN_REVISION";

  const puedeModificarIndicios = puedeAgregarEditarIndicios;
  const puedeAgregarIndicios = puedeAgregarEditarIndicios;

  const cambiarEstado = async (nuevoEstado: string) => {
    if (!id) return;

    if (nuevoEstado === "RECHAZADO" && !justificacion.trim()) {
      alert("Debes ingresar una justificación para el rechazo.");
      return;
    }

    try {
      await apiFetch(`/expedientes/${id}/estado`, {
        method: "POST",
        body: JSON.stringify({
          nuevoEstado,
          justificacionRechazo:
            nuevoEstado === "RECHAZADO" ? justificacion : null,
        }),
      });

      await cargarDetalle();
      alert("Estado actualizado correctamente");
    } catch (err) {
      console.error(err);
      alert("Error al cambiar el estado");
    }
  };

  const handleNuevoIndicioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNuevoIndicio((prev) => ({ ...prev, [name]: value }));
  };

  const agregarIndicio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    if (!nuevoIndicio.descripcion.trim()) {
      alert("La descripción es obligatoria.");
      return;
    }

    try {
      await apiFetch(`/expedientes/${id}/indicios`, {
        method: "POST",
        body: JSON.stringify({
          descripcion: nuevoIndicio.descripcion,
          color: nuevoIndicio.color || null,
          tamano: nuevoIndicio.tamano || null,
          peso: nuevoIndicio.peso || null,
          ubicacion: nuevoIndicio.ubicacion || null,
        }),
      });

      setNuevoIndicio({
        descripcion: "",
        color: "",
        tamano: "",
        peso: "",
        ubicacion: "",
      });
      await cargarDetalle();
    } catch (err) {
      console.error(err);
      alert("Error al agregar indicio");
    }
  };

  const empezarEditar = (indicio: Indicio) => {
    if (!puedeModificarIndicios) return;

    setEditandoId(indicio.id);
    setIndicioEditando({
      descripcion: indicio.descripcion || "",
      color: indicio.color || "",
      tamano: indicio.tamano || "",
      peso: indicio.peso || "",
      ubicacion: indicio.ubicacion || "",
    });
  };

  const handleEditarIndicioChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setIndicioEditando((prev) => ({ ...prev, [name]: value }));
  };

  const guardarEdicionIndicio = async (indicioId: number) => {
    if (!id) return;

    try {
      await apiFetch(`/expedientes/${id}/indicios/${indicioId}`, {
        method: "PUT",
        body: JSON.stringify({
          descripcion: indicioEditando.descripcion,
          color: indicioEditando.color || null,
          tamano: indicioEditando.tamano || null,
          peso: indicioEditando.peso || null,
          ubicacion: indicioEditando.ubicacion || null,
        }),
      });

      setEditandoId(null);
      setIndicioEditando({
        descripcion: "",
        color: "",
        tamano: "",
        peso: "",
        ubicacion: "",
      });

      await cargarDetalle();
    } catch (err) {
      console.error(err);
      alert("Error al actualizar indicio");
    }
  };

  const cancelarEditar = () => {
    setEditandoId(null);
    setIndicioEditando({
      descripcion: "",
      color: "",
      tamano: "",
      peso: "",
      ubicacion: "",
    });
  };

  const eliminarIndicio = async (indicioId: number) => {
    if (!id) return;
    if (!window.confirm("¿Seguro que deseas eliminar este indicio?")) return;

    try {
      await apiFetch(`/expedientes/${id}/indicios/${indicioId}`, {
        method: "DELETE",
      });
      await cargarDetalle();
    } catch (err) {
      console.error(err);
      alert("Error al eliminar indicio");
    }
  };

  return (
    <div>
      <h3>Detalle del Expediente {expediente.codigo}</h3>
      <p>
        <strong>Fecha:</strong>{" "}
        {new Date(expediente.fechaRegistro).toLocaleDateString()}
      </p>
      <p>
        <strong>Estado:</strong> {expediente.estado}
      </p>

      <div className="mt-3">
        {puedeCambiarARevision && (
          <button
            className="btn btn-warning me-2"
            onClick={() => cambiarEstado("EN_REVISION")}
          >
            Completar registro (enviar a revisión)
          </button>
        )}

        {puedeAprobarRechazar && (
          <>
            <button
              className="btn btn-success me-2"
              onClick={() => cambiarEstado("APROBADO")}
            >
              Aprobar
            </button>
            <button
              className="btn btn-danger"
              onClick={() => cambiarEstado("RECHAZADO")}
            >
              Rechazar
            </button>

            <div className="mt-2">
              <label className="form-label">Justificación de rechazo</label>
              <textarea
                className="form-control"
                rows={3}
                value={justificacion}
                onChange={(e) => setJustificacion(e.target.value)}
              />
            </div>
          </>
        )}

        {(expediente.estado === "RECHAZADO" ||
          expediente.estado === "EN_REGISTRO") &&
          !puedeAprobarRechazar && (
            <div className="mt-2">
              <small className="text-muted">
                Puedes seguir actualizando los indicios y luego marcar el
                expediente como completo para enviarlo a revisión.
              </small>
            </div>
          )}
      </div>

      <hr />
      <h5>Indicios</h5>

      <table className="table table-sm table-striped mt-2">
        <thead>
          <tr>
            <th>Descripción</th>
            <th>Color</th>
            <th>Tamaño</th>
            <th>Peso</th>
            <th>Ubicación</th>
            {puedeModificarIndicios && <th style={{ width: 160 }}>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {indicios.map((i) => (
            <tr key={i.id}>
              {editandoId === i.id ? (
                <>
                  <td>
                    <input
                      name="descripcion"
                      className="form-control form-control-sm"
                      value={indicioEditando.descripcion}
                      onChange={handleEditarIndicioChange}
                    />
                  </td>
                  <td>
                    <input
                      name="color"
                      className="form-control form-control-sm"
                      value={indicioEditando.color}
                      onChange={handleEditarIndicioChange}
                    />
                  </td>
                  <td>
                    <input
                      name="tamano"
                      className="form-control form-control-sm"
                      value={indicioEditando.tamano}
                      onChange={handleEditarIndicioChange}
                    />
                  </td>
                  <td>
                    <input
                      name="peso"
                      className="form-control form-control-sm"
                      value={indicioEditando.peso}
                      onChange={handleEditarIndicioChange}
                    />
                  </td>
                  <td>
                    <input
                      name="ubicacion"
                      className="form-control form-control-sm"
                      value={indicioEditando.ubicacion}
                      onChange={handleEditarIndicioChange}
                    />
                  </td>
                  {puedeModificarIndicios && (
                    <td>
                      <button
                        className="btn btn-sm btn-success me-1"
                        onClick={() => guardarEdicionIndicio(i.id)}
                      >
                        Guardar
                      </button>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={cancelarEditar}
                      >
                        Cancelar
                      </button>
                    </td>
                  )}
                </>
              ) : (
                <>
                  <td>{i.descripcion}</td>
                  <td>{i.color}</td>
                  <td>{i.tamano}</td>
                  <td>{i.peso}</td>
                  <td>{i.ubicacion}</td>
                  {puedeModificarIndicios && (
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => empezarEditar(i)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => eliminarIndicio(i.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {puedeAgregarIndicios && (
        <form className="mt-3" onSubmit={agregarIndicio}>
          <h6>Agregar nuevo indicio</h6>

          <div className="row g-2">
            <div className="col-md-4">
              <label className="form-label">Descripción *</label>
              <input
                name="descripcion"
                className="form-control form-control-sm"
                value={nuevoIndicio.descripcion}
                onChange={handleNuevoIndicioChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Color</label>
              <input
                name="color"
                className="form-control form-control-sm"
                value={nuevoIndicio.color}
                onChange={handleNuevoIndicioChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Tamaño</label>
              <input
                name="tamano"
                className="form-control form-control-sm"
                value={nuevoIndicio.tamano}
                onChange={handleNuevoIndicioChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Peso</label>
              <input
                name="peso"
                className="form-control form-control-sm"
                value={nuevoIndicio.peso}
                onChange={handleNuevoIndicioChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Ubicación</label>
              <input
                name="ubicacion"
                className="form-control form-control-sm"
                value={nuevoIndicio.ubicacion}
                onChange={handleNuevoIndicioChange}
              />
            </div>
          </div>

          <button className="btn btn-secondary btn-sm mt-3">
            Agregar indicio
          </button>
        </form>
      )}

      {!puedeAgregarIndicios && (
        <p className="mt-3 text-muted">
          No se pueden agregar ni modificar indicios cuando el expediente está
          en estado <strong>{expediente.estado}</strong>.
        </p>
      )}
    </div>
  );
};
