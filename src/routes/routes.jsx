import { Routes as ReactDomRoutes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Archivo from "../pages/Archivo/Archivo";
import Ventas from "../pages/Ventas/Ventas";
import Compras from "../pages/Compras/Compras";
import Clientes from "../pages/Clientes/Clientes";
import Proveedores from "../pages/Proveedores/Proveedores";
import Stock from "../pages/Stock/Stock";
import Caja from "../pages/Caja/Caja";
import Informes from "../pages/Informes/Informes";
import Configuracion from "../pages/Configuracion/Configuracion";
import Usuarios from "../pages/Usuarios/Usuarios";
import Ayuda from "../pages/Ayuda/Ayuda";

import Productos from "../pages/Stock/Productos";

export const Routes = () => {
  return (
    <ReactDomRoutes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/archivo" element={<Archivo />}></Route>
      <Route path="/ventas" element={<Ventas />}></Route>
      <Route path="/compras" element={<Compras />}></Route>
      <Route path="/clientes" element={<Clientes />}></Route>
      <Route path="/proveedores" element={<Proveedores />}></Route>
      <Route path="/stock" element={<Stock />}>
        <Route path="productos" element={<Productos />} />
      </Route>
      <Route path="/caja" element={<Caja />}></Route>
      <Route path="/informes" element={<Informes />}></Route>
      <Route path="/configuracion" element={<Configuracion />}></Route>
      <Route path="/usuarios" element={<Usuarios />}></Route>
      <Route path="/ayuda" element={<Ayuda />}></Route>
    </ReactDomRoutes>
  );
};
