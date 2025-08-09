import { useEffect, useState } from 'react';
import axios from 'axios';

function PrediccionTabla() {
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/predicciones/')
      .then(response => setDatos(response.data))
      .catch(error => console.error('Error cargando predicciones:', error));
  }, []);

  return (
    <div>
      <h2>Predicciones 2024</h2>
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Predicción</th>
          </tr>
        </thead>
     <tbody>
  {datos.map((fila, index) => (
    <tr key={index}>
   
      <td>{new Date(fila.fecha).toLocaleDateString('es-ES')}</td>

     <td>
  {Number(fila.prediccion ?? 0).toLocaleString('es-ES')}
</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
}

export default PrediccionTabla;
