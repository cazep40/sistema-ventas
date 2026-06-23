import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LayoutPage from "../layout/LayoutPage";
import VentasPage from "../pages/VentasPage";
import ResumenVentasPage from "../pages/ResumenVentasPage"; // Importamos el nuevo Dashboard

export default function Enrutador() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<LayoutPage />}>
                    <Route path="/" element={<Navigate to="/ventas" replace />} />
                    <Route path="/ventas" element={<VentasPage />} />
                    <Route path="/resumen" element={<ResumenVentasPage />} /> {/* Nueva Ruta */}
                    <Route path="*" element={<Navigate to="/ventas" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}