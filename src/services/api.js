

export async function getPredicciones() {
  const res = await fetch("http://127.0.0.1:8000/api/predicciones/");
  const data = await res.json();
  return data;
}