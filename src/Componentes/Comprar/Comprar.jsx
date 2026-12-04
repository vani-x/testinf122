import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Comprar() {
  const location = useLocation();
  const navigate = useNavigate();

  const productoInicial = location.state?.producto || "Escaner Fujitsu";
  const precioInicial = location.state?.precio || "7000";

  const [nombreCompleto, setNombreCompleto] = useState("Aquiles Brinco");
  const [producto, setProducto] = useState(productoInicial);
  const [precio, setPrecio] = useState(precioInicial);
  const [fecha, setFecha] = useState("2222-22-22");
  const [hora, setHora] = useState("11:11");
  const [vendedor, setVendedor] = useState("AlanBrito");
  const [observaciones, setObservaciones] = useState("Ninguno");

  const handleCancelar = () => {
    navigate("/Escaners");
  };

  const handleAceptar = (e) => {
    e.preventDefault();
    navigate("/venta", {
      state: {
        nombreCompleto,
        producto,
        precio,
        fecha,
        hora,
        vendedor,
        observaciones,
      },
    });
  };

  return (
    <div className="container my-5">
      <h4 className="text-center fw-bold mb-4">DATOS DEL CLIENTE</h4>

      <form onSubmit={handleAceptar} className="mx-auto" style={{ maxWidth: "700px" }}>
        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Nombre completo
          </label>
          <div className="col-sm-8">
            <input
              type="text"
              className="form-control"
              value={nombreCompleto}
              onChange={(e) => setNombreCompleto(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Producto
          </label>
          <div className="col-sm-8">
            <input
              type="text"
              className="form-control"
              value={producto}
              onChange={(e) => setProducto(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Precio
          </label>
          <div className="col-sm-8">
            <input
              type="number"
              className="form-control"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Fecha
          </label>
          <div className="col-sm-8">
            <input
              type="date"
              className="form-control"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Hora
          </label>
          <div className="col-sm-8">
            <input
              type="time"
              className="form-control"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Nombre del vendedor
          </label>
          <div className="col-sm-8">
            <input
              type="text"
              className="form-control"
              value={vendedor}
              onChange={(e) => setVendedor(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="row mb-4 align-items-center">
          <label className="col-sm-4 col-form-label text-sm-end fw-semibold">
            Observaciones
          </label>
          <div className="col-sm-8">
            <input
              type="text"
              className="form-control"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
            />
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-primary px-4"
            onClick={handleCancelar}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-danger px-4">
            Aceptar
          </button>
        </div>
      </form>
    </div>
  );
}