import { ShoppingCartOutlined, AppstoreOutlined, BarChartOutlined } from "@ant-design/icons";
import { Layout, Menu } from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const { Header, Footer, Sider, Content } = Layout;

export default function LayoutPage() {
    const navigate = useNavigate();
    const location = useLocation();

    // Determinar qué opción está activa según la URL actual
    const selectedKey = location.pathname === "/resumen" ? "2" : "1";

    const handleMenuClick = (e) => {
        if (e.key === "1") navigate("/ventas");
        if (e.key === "2") navigate("/resumen");
    };

    return (
        <Layout className="min-h-screen">
            <Sider
                breakpoint="lg"
                collapsedWidth="0"
                style={{ backgroundColor: "#e6f4ff", borderRight: "1px solid #bae0ff" }}
            >
                <div className="p-4 text-center font-bold text-xl text-blue-600 border-b border-blue-200">
                    SIST-VENT
                </div>
                <Menu
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    onClick={handleMenuClick}
                    style={{ backgroundColor: "#e6f4ff", border: "none" }}
                    items={[
                        {
                            key: "1",
                            icon: <ShoppingCartOutlined className="text-blue-600" />,
                            label: <span className="font-medium text-blue-800">Ventas</span>
                        },
                        {
                            key: "2",
                            icon: <BarChartOutlined className="text-blue-600" />,
                            label: <span className="font-medium text-blue-800">Resumen Ventas</span>
                        }
                    ]}
                />
            </Sider>

            <Layout>
                <Header style={{ backgroundColor: "#1677ff" }} className="flex items-center px-6 shadow-md">
                    <span className="text-white text-xl font-semibold flex items-center gap-2">
                        <AppstoreOutlined /> Módulo de Ventas
                    </span>
                </Header>

                <Content className="p-6 bg-slate-50">
                    <Outlet />
                </Content>

                <Footer className="text-center bg-white border-t border-slate-200 py-4 text-slate-500 font-medium">
                    2026 © Derechos Reservados CYM-Soft
                </Footer>
            </Layout>
        </Layout>
    );
}