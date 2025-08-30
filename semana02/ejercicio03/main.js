'use strict';

const http = require('http');
const url = require('url');
const repo = require('./repository/studentsRepository');

const PORT = process.env.PORT || 3002;

// Helpers
function sendJSON(res, code, payload) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}
function notFound(res) { sendJSON(res, 404, { message: 'No encontrado' }); }
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); }
      catch (e) { reject(new Error('JSON inválido')); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  const method = req.method;
  const pathname = parsed.pathname || '/';

  // GET /students
  if (method === 'GET' && pathname === '/students') {
    return sendJSON(res, 200, { data: repo.getAll() });
  }

  // GET /students/:id
  const matchGetById = pathname.match(/^\/students\/(\d+)$/);
  if (method === 'GET' && matchGetById) {
    const id = Number(matchGetById[1]);
    const found = repo.getById(id);
    if (!found) return notFound(res);
    return sendJSON(res, 200, { data: found });
  }

  // POST /students (crear con validación de obligatorios)
  if (method === 'POST' && pathname === '/students') {
    try {
      const body = await parseBody(req);
      const created = repo.create(body);
      if (created.error) {
        return sendJSON(res, 400, { message: 'Validación falló', errors: created.errors });
      }
      return sendJSON(res, 201, { message: 'Creado', data: created.student });
    } catch (e) {
      return sendJSON(res, 400, { message: e.message });
    }
  }

  // PUT /students/:id
  const matchPut = pathname.match(/^\/students\/(\d+)$/);
  if (method === 'PUT' && matchPut) {
    try {
      const id = Number(matchPut[1]);
      const body = await parseBody(req);
      const updated = repo.update(id, body);
      if (!updated) return notFound(res);
      return sendJSON(res, 200, { message: 'Actualizado', data: updated });
    } catch (e) {
      return sendJSON(res, 400, { message: e.message });
    }
  }

  // DELETE /students/:id
  const matchDel = pathname.match(/^\/students\/(\d+)$/);
  if (method === 'DELETE' && matchDel) {
    const id = Number(matchDel[1]);
    const ok = repo.remove(id);
    if (!ok) return notFound(res);
    return sendJSON(res, 200, { message: 'Eliminado' });
  }

  // TAREAS DEL WORD:
  // POST /students/ListByStatus
  if (method === 'POST' && pathname === '/students/ListByStatus') {
    try {
      const { status } = await parseBody(req);
      const list = repo.listByStatus(status);
      return sendJSON(res, 200, { data: list });
    } catch (e) {
      return sendJSON(res, 400, { message: e.message });
    }
  }

  // POST /students/ListByGrade
  if (method === 'POST' && pathname === '/students/ListByGrade') {
    try {
      const { min, max } = await parseBody(req);
      const list = repo.listByGrade(min, max);
      return sendJSON(res, 200, { data: list });
    } catch (e) {
      return sendJSON(res, 400, { message: e.message });
    }
  }

  // 404
  notFound(res);
});

server.listen(PORT, () => {
  console.log(`API REST escuchando en http://localhost:${PORT}`);
});
