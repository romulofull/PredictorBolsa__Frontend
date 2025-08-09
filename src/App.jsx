import { useEffect, useState } from "react";
import { getPredicciones } from "./services/api";
import "./App.css";

export default function App() {
  const [datos, setDatos] = useState([]);
  const [paginaActual, setPaginaActual] = useState(1);
  const filasPorPagina = 15;

  useEffect(() => {
    getPredicciones().then(data => setDatos(data));
  }, []);


  const indiceUltimaFila = paginaActual * filasPorPagina;
  const indicePrimeraFila = indiceUltimaFila - filasPorPagina;
  const datosPagina = datos.slice(indicePrimeraFila, indiceUltimaFila);


  const totalPaginas = Math.ceil(datos.length / filasPorPagina);
  const cambiarPagina = (numero) => setPaginaActual(numero);

  return (
    <div  style={{ width: '100%', height: '100%' }} className="container mt-4">
   <h1 className="titulo-bolsa">📊 Predicciones de Bolsa</h1>
<h2 className="subtitulo-ticker">APPLE</h2>
      <div className="table-responsive">
        <table className="table table-striped table-bordered table-hover">
          <thead className="table-green">
            <tr>
              {datos.length > 0 &&
                Object.keys(datos[0]).map((col, i) => (
                  <th key={i} className="text-center">{col}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {datosPagina.map((fila, i) => (
              <tr key={i}>
                {Object.values(fila).map((valor, j) => (
                  <td key={j} className="text-center">{valor}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <nav className="d-flex justify-content-center mt-3">
        <ul className="pagination">
  {(() => {
    let contenido = [];

    for (let pagina = 1; pagina <= totalPaginas; pagina++) {
      contenido.push(
        <li
          key={pagina}
          className={`page-item ${paginaActual === pagina ? "active" : ""}`}
        >
          <button
            className="page-link"
            onClick={() => cambiarPagina(pagina)}
          >
            {pagina}
          </button>
        </li>
      );
    }

    return contenido;
  })()}
</ul>
      </nav>
    </div>
  );
}
