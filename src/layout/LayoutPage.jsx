import { ShoppingCartOutlined, AppstoreOutlined } from "@ant-design/icons";
import { Layout, Menu } from "antd";
import { Outlet } from "react-router-dom";

const { Header, Footer, Sider, Content } = Layout;

export default function LayoutPage() {
    return (
        <Layout className="min-h-screen">
            {/* Sidebar con azul claro suave */}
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
                    defaultSelectedKeys={['1']}
                    style={{ backgroundColor: "#e6f4ff", border: "none" }}
                    items={[
                        {
                            key: "1",
                            icon: <ShoppingCartOutlined className="text-blue-600" />,
                            label: <span className="font-medium text-blue-800">Ventas</span>
                        }
                    ]}
                />
            </Sider>

            <Layout>
                {/* Header con azul claro y texto blanco/azul */}
                <Header style={{ backgroundColor: "#1677ff" }} className="flex items-center px-6 shadow-md">
                    <span className="text-white text-xl font-semibold flex items-center gap-2">
                        <AppstoreOutlined /> Módulo de Ventas
                    </span>
                </Header>

                {/* Contenido general */}
                <Content className="p-6 bg-slate-50">
                    <Outlet />
                </Content>

                {/* Footer centrado */}
                <Footer className="text-center bg-white border-t border-slate-200 py-4 text-slate-500 font-medium">
                    2026 © Derechos Reservados CYM-Soft
                </Footer>
            </Layout>
        </Layout>
    );
}