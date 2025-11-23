import { Outlet, NavLink, useNavigate } from "react-router-dom";

export const MainLayout = () => {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/login");
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <aside
        className="bg-dark text-white p-3"
        style={{ width: "250px", height: "100vh" }}
      >
        <h4 className="mb-3">DICRI</h4>

        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white" to="/expedientes">
              Expedientes
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white" to="/expedientes/nuevo">
              Nuevo expediente
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink className="nav-link text-white" to="/reportes">
              Reportes
            </NavLink>
          </li>
        </ul>

        <button className="btn btn-outline-light mt-4" onClick={logout}>
          Cerrar sesión
        </button>
      </aside>

      <div className="flex-grow-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};
