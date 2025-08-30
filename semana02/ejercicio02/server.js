'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const PORT = process.env.PORT || 3000;
const VIEWS_DIR = path.join(__dirname, 'views');

// Helper para resaltar notas mayores a 15
Handlebars.registerHelper('isTop', function (grade, options) {
  return (Number(grade) > 15) ? options.fn(this) : options.inverse(this);
});

function render(viewName, context = {}) {
  const filePath = path.join(VIEWS_DIR, `${viewName}.hbs`);
  const source = fs.readFileSync(filePath, 'utf8');
  const template = Handlebars.compile(source);
  return template(context);
}

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (req.url === '/') {
    const html = render('home', {
      title: 'Servidor con Handlebars',
      message: 'Bienvenido. Usa /about y /students para ver ejemplos.'
    });
    res.statusCode = 200;
    res.end(html);
    return;
  }

  if (req.url === '/about') {
    const html = render('about', {
      course: 'Desarrollo de Aplicaciones Web Avanzado',
      teacher: 'Edwin William Arévalo Sermeño',
      date: new Date().toLocaleDateString()
    });
    res.statusCode = 200;
    res.end(html);
    return;
  }

  if (req.url === '/students') {
    const students = [
      { name: 'Ana', grade: 18 },
      { name: 'Bruno', grade: 12 },
      { name: 'Carla', grade: 16 },
      { name: 'Diego', grade: 14 }
    ];
    const html = render('students', { students });
    res.statusCode = 200;
    res.end(html);
    return;
  }

  // 404
  res.statusCode = 404;
  res.end('<h1>404 - Vista no encontrada</h1>');
});

server.listen(PORT, () => {
  console.log(`Servidor HBS en http://localhost:${PORT}`);
});
