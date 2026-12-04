import CarrucelDeImagenes from "./Carrusel/Carrusel";
import "./Home.css";
import { Link } from "react-router-dom";
import Escaners from "./Imagenes/escaners.webp";
import Portatiles from "./Imagenes/portatilhppavilion.webp";
import Pc from "./Imagenes/pcdelloptiplex7090.webp";
import Impresoras from "./Imagenes/impepson321.webp";

const Home = () => {
  return (
    <div className="fondo">
      <CarrucelDeImagenes />
      <div className="container mt-4">
        <div className="row g-4 justify-content-center">
          <div className="col-12 col-md-6 text-center">
            <Link to="/Escaners" className="enlace">
              <img className="img-home" src={Escaners} alt="Escaners" />
              <h6>Escaners</h6>
            </Link>
          </div>
          <div className="col-12 col-md-6 text-center">
            <Link to="/Portatiles" className="enlace">
              <img className="img-home" src={Portatiles} alt="Portatiles" />
              <h6>Portatiles</h6>
            </Link>
          </div>
          <div className="col-12 col-md-6 text-center">
            <Link to="/Pcescritorio" className="enlace">
              <img className="img-home" src={Pc} alt="Pc de Escritorio" />
              <h6>Pc-Escritorio</h6>
            </Link>
          </div>
          <div className="col-12 col-md-6 text-center">
            <Link to="/Impresoras" className="enlace">
              <img className="img-home" src={Impresoras} alt="Impresoras" />
              <h6>Impresoras</h6>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;