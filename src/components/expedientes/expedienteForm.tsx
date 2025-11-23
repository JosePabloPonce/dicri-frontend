export const ExpedienteForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Guardar expediente...");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-3">
        <label className="form-label">Código DICRI</label>
        <input type="text" className="form-control" required />
      </div>

      <div className="mb-3">
        <label className="form-label">Fecha de registro</label>
        <input type="date" className="form-control" required />
      </div>

      <button className="btn btn-primary">Guardar</button>
    </form>
  );
};
