import { useState, useEffect } from "react";
import { Card, DatePicker, Table, Statistic, Row, Col, Empty, Tag } from "antd";
import { Column } from "@ant-design/plots";
import { CalendarOutlined, LineChartOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

export default function ResumenVentasPage() {
    const [allData, setAllData] = useState([]);
    const [fechaFiltro, setFechaFiltro] = useState(dayjs());

    useEffect(() => {
        const ventasGuardadas = localStorage.getItem("SIST_VENTAS_DATA");
        if (ventasGuardadas) {
            setAllData(JSON.parse(ventasGuardadas));
        }
    }, []);

    // --- CORRECCIÓN CRÍTICA: Filtrado usando comparación de tiempo pura (.isSame) ---
    const ventasDelDia = allData.filter(item => {
        if (!item.fecha) return false;
        // Compara si la fecha del ítem es el mismo 'day' (día) que la seleccionada, ignorando formatos de string
        return dayjs(item.fecha).isSame(fechaFiltro, "day");
    });

    // Recaudación exacta basada en el nuevo filtro
    const totalDelDia = ventasDelDia.reduce((sum, item) => sum + (Number(item.total) || 0), 0);

    // Agrupación para el gráfico usando el mismo formateo homologado
    const ventasAgrupadasPorFecha = allData.reduce((acc, item) => {
        if (!item.fecha) return acc;
        const fechaLegible = dayjs(item.fecha).format("DD/MM");
        acc[fechaLegible] = (acc[fechaLegible] || 0) + (Number(item.total) || 0);
        return acc;
    }, {});

    const chartData = Object.keys(ventasAgrupadasPorFecha).map(fecha => ({
        fecha: fecha,
        monto: ventasAgrupadasPorFecha[fecha]
    })).sort((a, b) => a.fecha.localeCompare(b.fecha));

    const chartConfig = {
        data: chartData,
        xField: "fecha",
        yField: "monto",
        style: {
            fill: "#1677ff",
            radiusTopLeft: 4,
            radiusTopRight: 4,
        },
        label: {
            text: (d) => `S/ ${d.monto.toFixed(0)}`,
            position: "top",
            style: { fill: "#475569", fontSize: 11, fontWeight: "bold" }
        },
        axis: {
            y: { title: "Monto (S/)" },
            x: { title: "Día" }
        },
        tooltip: {
            items: [{ channel: "y", valueFormatter: (v) => `S/ ${v.toFixed(2)}` }]
        }
    };

    const columns = [
        { title: "CLIENTE", dataIndex: "nombreCliente", key: "nombreCliente" },
        { title: "PRODUCTO", dataIndex: "producto", key: "producto" },
        { title: "CANT.", dataIndex: "cantidad", key: "cantidad" },
        { 
            title: "TOTAL", 
            dataIndex: "total", 
            key: "total",
            render: (v) => `S/ ${Number(v).toFixed(2)}`
        },
        { 
            title: "PAGO", 
            dataIndex: "formaPago", 
            key: "formaPago",
            render: (fp) => <Tag color="purple">{fp}</Tag>
        }
    ];

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto">
            {/* Controles y Recaudación */}
            <Row gutter={[16, 16]}>
                <Col xs={24} md={10}>
                    <Card 
                        title={<span className="text-blue-700 font-semibold"><CalendarOutlined /> Consultar Ventas Diarias</span>} 
                        className="shadow-sm border-blue-100"
                    >
                        <div className="flex items-center gap-4 py-2">
                            <span className="text-slate-600 font-medium">Seleccionar Día:</span>
                            <DatePicker 
                                value={fechaFiltro} 
                                onChange={(date) => date && setFechaFiltro(date)} 
                                format="DD/MM/YYYY" 
                                allowClear={false} 
                                className="w-full"
                            />
                        </div>
                    </Card>
                </Col>
                <Col xs={24} md={14}>
                    <Card className="shadow-sm border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50">
                        <Statistic 
                            title={<span className="text-blue-800 font-medium text-sm">RECAUDACIÓN TOTAL DEL DÍA ({fechaFiltro.format("DD/MM/YYYY")})</span>}
                            value={totalDelDia}
                            precision={2}
                            prefix={<span className="text-blue-600 mr-1">S/</span>}
                            valueStyle={{ color: "#1d4ed8", fontWeight: "bold", fontSize: "2rem" }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Grid vs Gráfico */}
            <Row gutter={[16, 16]}>
                <Col xs={24} lg={11}>
                    <Card 
                        title={<span className="text-slate-700 font-semibold">Detalle del Día Seleccionado</span>}
                        className="shadow-sm h-full"
                    >
                        <Table 
                            dataSource={ventasDelDia} 
                            columns={columns} 
                            pagination={{ pageSize: 8 }}
                            locale={{ emptyText: "No se registraron ventas en esta fecha." }}
                        />
                    </Card>
                </Col>
                
                <Col xs={24} lg={13}>
                    <Card 
                        title={<span className="text-blue-700 font-semibold"><LineChartOutlined /> Rendimiento de Ventas por Día (Monto Acumulado)</span>}
                        className="shadow-sm h-full border-blue-50"
                    >
                        {chartData.length > 0 ? (
                            <div className="pt-4 h-64">
                                <Column {...chartConfig} />
                            </div>
                        ) : (
                            <Empty description="No hay historial de datos para graficar." className="py-8" />
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
}