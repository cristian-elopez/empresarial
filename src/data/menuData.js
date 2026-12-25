export const menuItems = [
  {
    id: "Archivo",
    name: "Archivo",
    path: "/archivo",
    actions: [
      { id: 1, label: "Abrir", icon: "open" },
      { id: 2, label: "Guardar", icon: "save" },
    ],
  },
  {
    id: "Ventas",
    name: "Ventas",
    path: "/ventas",
    actions: [
      { id: 1, label: "Factura", icon: "bill" },
      { id: 2, label: "Remito", icon: "truck" },
      { id: 3, label: "Pedido", icon: "cart" },
      { id: 4, label: "Presupuesto", icon: "budget" },
      { id: 5, label: "Consulta", icon: "search" },
      { id: 6, label: "Anulación", icon: "cancel" },
      // prettier-ignore
      { id: 7, label: "Cuenta\nCorriente", icon: "accounts" },
      { id: 8, label: "Movimientos", icon: "arrows" },
    ],
  },
  {
    id: "Compras",
    name: "Compras",
    path: "/compras",
    actions: [
      { id: 1, label: "Factura", icon: "bill" },
      { id: 2, label: "Remito", icon: "truck" },
      { id: 3, label: "Pedido", icon: "cart" },
      { id: 4, label: "Presupuesto", icon: "budget" },
      { id: 5, label: "Consulta", icon: "search" },
      { id: 6, label: "Anulación", icon: "cancel" },
      // prettier-ignore
      { id: 7, label: "Cuenta\nCorriente", icon: "accounts" },
      { id: 8, label: "Precios", icon: "coin" },
    ],
  },
  {
    id: "Clientes",
    name: "Clientes",
    path: "/clientes",
    actions: [
      { id: 1, label: "Crea", icon: "create" },
      { id: 2, label: "Modifica", icon: "edit" },
      { id: 3, label: "Elimina", icon: "delete" },
      { id: 4, label: "Consulta", icon: "search" },
      // prettier-ignore
      { id: 5, label: "Cuenta\nCorriente", icon: "accounts" },
    ],
  },
  {
    id: "Proveedores",
    name: "Proveedores",
    path: "/proveedores",
    actions: [
      { id: 1, label: "Crea", icon: "create" },
      { id: 2, label: "Modifica", icon: "edit" },
      { id: 3, label: "Elimina", icon: "delete" },
      { id: 4, label: "Consulta", icon: "search" },
      // prettier-ignore
      { id: 5, label: "Cuenta\nCorriente", icon: "accounts" },
    ],
  },
  {
    id: "Stock",
    name: "Stock",
    path: "/stock",
    actions: [
      { id: 1, label: "Productos", icon: "products", path: "/stock/productos" },
      { id: 2, label: "Categorias", icon: "categories" },
      { id: 3, label: "Marcas", icon: "apps" },
      { id: 4, label: "Ajuste", icon: "settings" },
    ],
  },
  {
    id: "Caja",
    name: "Caja",
    path: "/caja",
    actions: [{ id: 1, label: "Consulta", icon: "search" }],
  },
  {
    id: "Informes",
    name: "Informes",
    path: "/informes",
    actions: [
      { id: 1, label: "Ventas por día", icon: "report" },
      { id: 2, label: "Ventas por mes", icon: "report" },
      // prettier-ignore
      { id: 3, label: "Productos más vendidos", icon: "bestSelling" },
      { id: 4, label: "Ganancias", icon: "earnings" },
      { id: 5, label: "IVA", icon: "book" },
    ],
  },
  {
    id: "Configuración",
    name: "Configuración",
    path: "/configuracion",
    actions: [
      { id: 1, label: "Datos de empresa", icon: "enterprise" },
      { id: 2, label: "Moneda", icon: "coin" },
      { id: 3, label: "Copia de seguridad", icon: "backup" },
    ],
  },
  {
    id: "Usuarios",
    name: "Usuarios",
    path: "/usuarios",
    actions: [
      { id: 1, label: "Crea", icon: "create" },
      { id: 2, label: "Modifica", icon: "edit" },
      { id: 3, label: "Elimina", icon: "delete" },
      { id: 4, label: "Permisos", icon: "bill" },
      { id: 5, label: "Salir", icon: "exit" },
    ],
  },
  {
    id: "Ayuda",
    name: "Ayuda",
    path: "/ayuda",
    actions: [{ id: 1, label: "Soporte", icon: "support" }],
  },
];
