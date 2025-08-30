'use strict';
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  switch (req.url) {
    case '/':
      res.statusCode = 200;
      res.end(`
        <h1>Página principal</h1>
        <p>Bienvenido al servidor web en Node.js</p>
        <nav>
          <a href="/">/</a> |
          <a href="/about">/about</a> |
          <a href="/contact">/contact</a> |
          <a href="/services">/services</a> |
          <a href="/error">/error</a>
        </nav>
      `);
      break;

    case '/about':
      res.statusCode = 200;
      res.end(`
        <h1>Acerca de</h1>
        <p>Servidor Node.js usando el módulo http.</p>
        <a href="/">Volver</a>
      `);
      break;

    case '/contact':
      res.statusCode = 200;
      res.end(`
        <h1>Contacto</h1>
        <ul>
          <li>Email: ejemplo@correo.com</li>
          <li>Teléfono: 999-999-999</li>
        </ul>
        <a href="/">Volver</a>
      `);
      break;

    // Tarea: nueva ruta /services
    case '/services':
      res.statusCode = 200;
      res.end(`
        <h1>Servicios</h1>
        <ul>
          <li>Desarrollo Web</li>
          <li>APIs REST</li>
          <li>Consultoría</li>
        </ul>
        <a href="/">Volver</a>
      `);
      break;

    // Tarea: ruta /error con estado 500
    case '/error':
      res.statusCode = 500;
      res.end(`
        <h1>Error 500</h1>
        <p>Hubo un error interno del servidor (simulado).</p>
        <a href="/">Volver</a>
      `);
      break;

    default:
      // 404 para cualquier otra ruta
      res.statusCode = 404;
      res.end(`
        <h1>404 - No encontrado</h1>
        <p>La ruta ${req.url} no existe.</p>
        <a href="/">Volver al inicio</a>
      `);
      break;
  }
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
