// services/api.js

async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(Error en la solicitud: ${response.status});
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error al obtener los datos:', error.message);
    throw error;
  }
}

module.exports = { fetchData };