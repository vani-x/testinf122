import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Venta() {
  const location = useLocation();
  const datos = location.state || {};

  const cliente = datos.nombreCompleto || "Perez Sandoval Pedro";
  const producto = datos.producto || "Escaner Fujitsu";
  const precio = datos.precio || "7000";

  return (
    <div className="container my-5 text-start" style={{ maxWidth: "700px" }}>
      <h2 className="fw-bold mb-3">Sistema integrado Softtech s.r.l.</h2>
      <h4 className="mb-3">Venta realizada con exito</h4>

      <p className="mb-1">
        <strong>Cliente:</strong> {cliente}
      </p>
      <p className="mb-1">
        <strong>Producto:</strong> {producto}
      </p>
      <p className="mb-4">
        <strong>Precio:</strong> {precio} Bs.
      </p>

      <Link to="/" className="btn btn-link p-0">
        Volver a la pagina principal
      </Link>
    </div>
  );
}