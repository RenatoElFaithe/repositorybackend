require('dotenv').config(); // Carga las variables del archivo .env
const http = require('http'); // Módulo para crear el servidor

function requestController() {
  console.log('¡Bienvenidos al curso!');
}

// Creamos el servidor
const server = http.createServer(requestController);

const PORT = process.env.PORT; // Obtenemos el puerto desde las variables de entorno

// Ponemos el servidor a escuchar en el puerto especificado
server.listen(PORT, function() {
  console.log("Aplicación corriendo en: " + PORT);
});