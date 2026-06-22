import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LayoutPage from "../layout/LayoutPage";
import VentasPage from "../pages/VentasPage";

export default function Enrutador() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<LayoutPage />}>
                    {/* Apuntamos la raíz directamente a tu nuevo módulo de Ventas */}
                    <Route path="/" element={<VentasPage />} />
                    <Route path="/ventas" element={<VentasPage />} />
                    {/* Redirección por seguridad si escriben cualquier otra ruta */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}