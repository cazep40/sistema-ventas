import { useState, useEffect } from "react";
import { Form, Input, InputNumber, Select, Button, Table, Card, Modal, Space, Tag, Popconfirm, DatePicker } from "antd";
import { EditOutlined, DeleteOutlined, SaveOutlined, FileTextOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

export default function VentasPage() {
    const [form] = Form.useForm();
    const [editForm] = Form.useForm();
    const [data, setData] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);

    const precioWatch = Form.useWatch("precio", form) || 0;
    const cantidadWatch = Form.useWatch("cantidad", form) || 0;
    const totalEstimado = precioWatch * cantidadWatch;

    const editPrecioWatch = Form.useWatch("precio", editForm) || 0;
    const editCantidadWatch = Form.useWatch("cantidad", editForm) || 0;
    const editTotalEstimado = editPrecioWatch * editCantidadWatch;

    useEffect(() => {
        const ventasGuardadas = localStorage.getItem("SIST_VENTAS_DATA");
        if (ventasGuardadas) {
            setData(JSON.parse(ventasGuardadas));
        }
    }, []);

    const guardarEnLocalStorage = (nuevasVentas) => {
        setData(nuevasVentas);
        localStorage.setItem("SIST_VENTAS_DATA", JSON.stringify(nuevasVentas));
    };

    const registrarVenta = (values) => {
        const nuevaVenta = {
            ...values,
            key: Date.now().toString(),
            // Guardamos la fecha en formato string YYYY-MM-DD para procesarla fácilmente
            fecha: values.fecha ? values.fecha.format("YYYY-MM-DD") : dayjs().format("YYYY-MM-DD"),
            total: values.precio * values.cantidad
        };
        const nuevasVentas = [...data, nuevaVenta];
        guardarEnLocalStorage(nuevasVentas);
        form.resetFields();
    };

    const abrirEditar = (record) => {
        setEditingRecord(record);
        editForm.setFieldsValue({
            ...record,
            fecha: dayjs(record.fecha)
        });
        setIsModalOpen(true);
    };

    const confirmarEdicion = () => {
        editForm.validateFields().then((values) => {
            const nuevasVentas = data.map((item) => {
                if (item.key === editingRecord.key) {
                    return {
                        ...item,
                        ...values,
                        fecha: values.fecha ? values.fecha.format("YYYY-MM-DD") : item.fecha,
                        total: values.precio * values.cantidad
                    };
                }
                return item;
            });
            guardarEnLocalStorage(nuevasVentas);
            setIsModalOpen(false);
            setEditingRecord(null);
            editForm.resetFields();
        });
    };

    const eliminarVenta = (key) => {
        const nuevasVentas = data.filter((item) => item.key !== key);
        guardarEnLocalStorage(nuevasVentas);
    };

    const totalGeneralTodasVentas = data.reduce((acc, item) => acc + (item.total || 0), 0);

    // ORDENAR EL GRID: De mayor a menor por fecha (Más reciente primero)
    const datosOrdenados = [...data].sort((a, b) => dayjs(b.fecha).unix() - dayjs(a.fecha).unix());

    const columns = [
        {
            title: "FECHA",
            dataIndex: "fecha",
            key: "fecha",
            render: (text) => <span className="font-medium text-slate-600">{dayjs(text).format("DD/MM/YYYY")}</span>
        },
        {
            title: "COD. CLIENTE",
            dataIndex: "codCliente",
            key: "codCliente",
            render: (text) => <Tag color="blue">{text}</Tag>
        },
        { title: "CLIENTE", dataIndex: "nombreCliente", key: "nombreCliente" },
        { title: "PRODUCTO", dataIndex: "producto", key: "producto" },
        { 
            title: "CATEGORIA", 
            dataIndex: "categoria", 
            key: "categoria",
            render: (cat) => <Tag color="geekblue">{cat}</Tag>
        },
        { 
            title: "PRECIO", 
            dataIndex: "precio", 
            key: "precio", 
            render: (v) => `S/ ${Number(v).toFixed(2)}` 
        },
        { title: "CANT.", dataIndex: "cantidad", key: "cantidad" },
        { 
            title: "TOTAL", 
            dataIndex: "total", 
            key: "total", 
            className: "font-semibold text-blue-600",
            render: (v) => `S/ ${Number(v).toFixed(2)}` 
        },
        { 
            title: "FORMA PAGO", 
            dataIndex: "formaPago", 
            key: "formaPago",
            render: (fp) => <Tag color="purple">{fp}</Tag>
        },
        {
            title: "ACCIONES",
            key: "acciones",
            render: (_, record) => (
                <Space size="middle">
                    <Button 
                        type="text" 
                        icon={<EditOutlined className="text-amber-500 hover:text-amber-600" />} 
                        onClick={() => abrirEditar(record)} 
                    />
                    <Popconfirm
                        title="¿Eliminar esta venta?"
                        onConfirm={() => eliminarVenta(record.key)}
                        okText="Sí"
                        cancelText="No"
                    >
                        <Button 
                            type="text" 
                            icon={<DeleteOutlined className="text-rose-500 hover:text-rose-600" />} 
                        />
                    </Popconfirm>
                </Space>
            )
        }
    ];

    return (
        <div className="flex flex-col gap-6 max-w-7xl mx-auto">
            <Form form={form} layout="vertical" onFinish={registrarVenta} initialValues={{ cantidad: 1, fecha: dayjs() }}>
                {/* Card Formulario con Fecha al extremo derecho de la cabecera */}
                <Card 
                    title={
                        <div className="flex justify-between items-center w-full flex-wrap gap-2">
                            <span className="text-blue-700 font-semibold text-lg flex items-center gap-2">
                                <FileTextOutlined /> Registrar Nueva Venta
                            </span>
                            <div className="flex items-center gap-2 font-normal text-sm">
                                <span className="text-slate-600 font-medium">Fecha de Venta:</span>
                                <Form.Item name="fecha" noStyle rules={[{ required: true, message: "Requerido" }]}>
                                    <DatePicker format="DD/MM/YYYY" allowClear={false} style={{ width: 140 }} />
                                </Form.Item>
                            </div>
                        </div>
                    }
                    className="shadow-sm border-blue-100"
                    headStyle={{ backgroundColor: "#e6f4ff" }}
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        <Form.Item label="COD. CLIENTE" name="codCliente" rules={[{ required: true }, { max: 6 }]}>
                            <Input placeholder="Ej: 000123" maxLength={6} />
                        </Form.Item>

                        <Form.Item label="NOMBRE CLIENTE" name="nombreCliente" rules={[{ required: true }]}>
                            <Input placeholder="Nombre completo" />
                        </Form.Item>

                        <Form.Item label="PRODUCTO" name="producto" rules={[{ required: true }]}>
                            <Input placeholder="Nombre del artículo" />
                        </Form.Item>

                        <Form.Item label="CATEGORÍA" name="categoria" rules={[{ required: true }]}>
                            <Select placeholder="Seleccionar" options={[
                                { value: "Electrónica", label: "Electrónica" },
                                { value: "Ropa", label: "Ropa" },
                                { value: "Alimentos", label: "Alimentos" },
                                { value: "Abarrotes", label: "Abarrotes" },
                                { value: "Bebidas", label: "Bebidas" },
                                { value: "Otros", label: "Otros" }
                            ]} />
                        </Form.Item>

                        <Form.Item label="PRECIO (S/)" name="precio" rules={[{ required: true }]}>
                            <InputNumber min={0} className="w-full" precision={2} placeholder="0.00" />
                        </Form.Item>

                        <Form.Item label="CANTIDAD" name="cantidad" rules={[{ required: true }]}>
                            <InputNumber min={1} className="w-full" precision={0} />
                        </Form.Item>

                        <Form.Item label="FORMA DE PAGO" name="formaPago" rules={[{ required: true }]}>
                            <Select placeholder="Seleccionar" options={[
                                { value: "Efectivo", label: "Efectivo" },
                                { value: "Tarjeta", label: "Tarjeta" },
                                { value: "Yape", label: "Yape" },
                                { value: "Plin", label: "Plin" },
                                { value: "Crédito", label: "Crédito" }
                            ]} />
                        </Form.Item>

                        <div className="flex flex-col justify-end pb-6">
                            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} className="w-full bg-blue-600">
                                REGISTRAR VENTA
                            </Button>
                        </div>
                    </div>

                    {totalEstimado > 0 && (
                        <div className="mt-2 text-right">
                            <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-md font-semibold border border-blue-200">
                                Total de esta venta: S/ {totalEstimado.toFixed(2)}
                            </span>
                        </div>
                    )}
                </Card>
            </Form>

            {/* Listado con Ordenación Aplicada */}
            <Card 
                title={<span className="text-blue-700 font-semibold text-lg">Historial de Ventas Registradas</span>}
                className="shadow-sm border-blue-100"
                headStyle={{ backgroundColor: "#e6f4ff" }}
            >
                <Table 
                    dataSource={datosOrdenados} 
                    columns={columns} 
                    pagination={{ pageSize: 8, showTotal: (total) => `${total} ventas en total` }}
                    footer={() => (
                        <div className="flex justify-between items-center px-4 py-1 bg-blue-50 border border-blue-100 rounded-md">
                            <span className="font-bold text-slate-700 text-base">Total general de ventas acumuladas:</span>
                            <span className="font-bold text-lg text-blue-700">S/ {totalGeneralTodasVentas.toFixed(2)}</span>
                        </div>
                    )}
                />
            </Card>

            {/* Modal de edición */}
            <Modal
                title={<span className="text-blue-700 font-bold">Modificar Datos de la Venta</span>}
                open={isModalOpen}
                onOk={confirmarEdicion}
                onCancel={() => { setIsModalOpen(false); setEditingRecord(null); }}
                okText="Aceptar"
                cancelText="Cancelar"
                okButtonProps={{ className: "bg-blue-600" }}
                destroyOnClose
            >
                <Form form={editForm} layout="vertical" className="mt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Form.Item label="Fecha de la Venta" name="fecha" rules={[{ required: true }]}>
                            <DatePicker format="DD/MM/YYYY" className="w-full" allowClear={false} />
                        </Form.Item>
                        <Form.Item label="COD. CLIENTE" name="codCliente" rules={[{ required: true }, { max: 6 }]}>
                            <Input maxLength={6} />
                        </Form.Item>
                        <Form.Item label="NOMBRE CLIENTE" name="nombreCliente" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                        <Form.Item label="PRODUCTO" name="producto" rules={[{ required: true }]}>
                            <Input />
                        </Form.Item>
                        <Form.Item label="CATEGORÍA" name="categoria" rules={[{ required: true }]}>
                            <Select options={[
                                { value: "Electrónica", label: "Electrónica" },
                                { value: "Ropa", label: "Ropa" },
                                { value: "Alimentos", label: "Alimentos" },
                                { value: "Abarrotes", label: "Abarrotes" },
                                { value: "Bebidas", label: "Bebidas" },
                                { value: "Otros", label: "Otros" }
                            ]} />
                        </Form.Item>
                        <Form.Item label="PRECIO (S/)" name="precio" rules={[{ required: true }]}>
                            <InputNumber min={0} className="w-full" precision={2} />
                        </Form.Item>
                        <Form.Item label="CANTIDAD" name="cantidad" rules={[{ required: true }]}>
                            <InputNumber min={1} className="w-full" precision={0} />
                        </Form.Item>
                        <Form.Item label="FORMA DE PAGO" name="formaPago" rules={[{ required: true }]}>
                            <Select options={[
                                { value: "Efectivo", label: "Efectivo" },
                                { value: "Tarjeta", label: "Tarjeta" },
                                { value: "Yape", label: "Yape" },
                                { value: "Plin", label: "Plin" },
                                { value: "Crédito", label: "Crédito" }
                            ]} />
                        </Form.Item>
                    </div>
                    {editTotalEstimado > 0 && (
                        <div className="mt-4 text-right p-2 bg-slate-50 rounded border">
                            <span className="font-semibold text-slate-700">Nuevo Total Calculado: </span>
                            <span className="font-bold text-blue-600">S/ {editTotalEstimado.toFixed(2)}</span>
                        </div>
                    )}
                </Form>
            </Modal>
        </div>
    );
}