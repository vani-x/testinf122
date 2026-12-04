import React, { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";
import "./Escaners.css";

const escaneresData = [
  {
    id: 1,
    nombre: "Escaner Fujitsu",
    modelo: "FI-7260",
    precio: 7000,
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-SCANSNAP-IX100-2.jpg",
  },
  {
    id: 2,
    nombre: "Escaner Mas Poderoso",
    modelo: "FI-7800",
    precio: 8500,
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-SCANSNAP-IX100-2.jpg",
  },
  {
    id: 3,
    nombre: "Escaner Mas Barato",
    modelo: "FI-7600",
    precio: 7800,
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/FI7600-2.jpg",
  },
  {
    id: 4,
    nombre: "Escaner Mas Rapido",
    modelo: "FI-7160",
    precio: 6200,
    imagen:
      "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg",
  },
  {
    id: 5,
    nombre: "Escaner Otro Mas Rapido",
    modelo: "FI-7700",
    precio: 9100,
    imagen:
      // "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7800-2.jpg",
      "https://intecsa.com.bo/wp-content/uploads/2026/06/3.jpg",
  },
];

export default function Escaners() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div className="fondo-escaners text-center">
      <h3 className="mb-4">Escaners</h3>

      <div className="escaner-carrusel-box shadow">
        <Carousel activeIndex={index} onSelect={handleSelect} interval={null}>
          {escaneresData.map((item) => (
            <Carousel.Item key={item.id}>
              <img
                src={item.imagen}
                alt={`${item.nombre} ${item.modelo}`}
                className="d-block mx-auto escaner-img rounded"
              />
              <div className="mt-3">
                <h5 className="mb-1">
                  {item.nombre} — Modelo: {item.modelo}
                </h5>
                <p className="text-muted mb-3">Precio: {item.precio} Bs.</p>
                <Link
                  to="/comprar"
                  state={{
                    producto: item.nombre,
                    modelo: item.modelo,
                    precio: item.precio,
                  }}
                  className="btn btn-primary px-4"
                >
                  Comprar
                </Link>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      <div className="mt-4">
        <Link to="/" className="btn btn-warning">
          Volver a la pagina Principal
        </Link>
      </div>
    </div>
  );
}