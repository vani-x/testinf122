import React from "react";
import { Link } from "react-router-dom";
import "./Impresoras.css";


import impMatricial from "./Imagenes/impre1.jpg";
import impEspson from "./Imagenes/impre2.jpg";
import impOtroEpson from "./Imagenes/impre3.jpg";

export default function Impresoras() {
  return (
    <div className="bg-white py-4">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src={impMatricial}
                className="card-img-top"
                alt="Impresora Matricial"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">Impresora Matricial</h6>
                  <p className="card-text text-muted small">
                    Modelo: LQ-590II EPSON
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src="https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-HP-M507-DN-2.jpg"
                className="card-img-top"
                alt="Impresora LaserJet Enterprise"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">
                    Impresora LaserJet Enterprise
                  </h6>
                  <p className="card-text text-muted small">
                    Modelo: M612dn HP
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src="https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-EPSON-DFX-9000-2.jpg"
                className="card-img-top"
                alt="Impresora matricial"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">Impresora matricial</h6>
                  <p className="card-text text-muted small">
                    Modelo: Epson LQ590II
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src={impEspson}
                className="card-img-top"
                alt="Impresora LaserJet Enterprise"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">
                    Impresora Laser Big Big Big
                  </h6>
                  <p className="card-text text-muted small">
                    Modelo: M666n HP
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src={impOtroEpson}
                className="card-img-top"
                alt="Impresora EcoTank M1180 EPSON, 20"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">
                    Impresora EcoTank M1180 EPSON, 20
                  </h6>
                  <p className="card-text text-muted small">
                    Modelo: M612dn HP
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4 formato2">
            <div className="card h-100 text-center">
              <img
                src="https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-EPSON-DFX-9000-2.jpg"
                className="card-img-top"
                alt="Impresora LaserJet Enterprise"
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h6 className="card-title fw-bold">
                    Impresora LaserJet Enterprise
                  </h6>
                  <p className="card-text text-muted small">
                    Modelo: M612dn HP
                  </p>
                </div>
                <div className="mt-3">
                  <Link to="/venta" className="btn btn-primary btn-sm px-3">
                    Comprar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-warning btn-sm">
            Volver a la pagina Principal
          </Link>
        </div>
      </div>
    </div>
  );
}