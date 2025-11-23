import { Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { LoginPage } from "../pages/LoginPage";
import { ExpedientesListPage } from "../pages/ExpedienteListPage";
import { ExpedienteNewPage } from "../pages/ExpedienteNewPage";
import { ExpedienteDetailPage } from "../pages/ExpedienteDetailPage";
import { ReportesPage } from "../pages/ReportesPage";

const AppRouter = () => {
  return (
    <Routes>
      {/* Login sin layout */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas con layout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/expedientes" replace />} />
        <Route path="expedientes" element={<ExpedientesListPage />} />
        <Route path="expedientes/nuevo" element={<ExpedienteNewPage />} />
        <Route path="expedientes/:id" element={<ExpedienteDetailPage />} />
        <Route path="reportes" element={<ReportesPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRouter;
