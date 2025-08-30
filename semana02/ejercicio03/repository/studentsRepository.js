'use strict';

let nextId = 4;

// Datos de ejemplo (incluimos los "nuevos campos" para que puedas listar/actualizar)
let students = [
  { id: 1, name: 'Ana',    email: 'ana@example.com',    career: 'Sistemas',  phone: '999111222', average: 17, status: 'activo',   createdAt: new Date().toISOString() },
  { id: 2, name: 'Bruno',  email: 'bruno@example.com',  career: 'Industrial',phone: '999333444', average: 13, status: 'inactivo', createdAt: new Date().toISOString() },
  { id: 3, name: 'Carla',  email: 'carla@example.com',  career: 'Sistemas',  phone: '999555666', average: 15, status: 'activo',   createdAt: new Date().toISOString() }
];

function validateRequired(data) {
  const missing = [];
  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Body inválido'] };
  }
  for (const field of ['name', 'email', 'career', 'phone']) {
    if (!data[field] || String(data[field]).trim() === '') {
      missing.push(field);
    }
  }
  if (missing.length) {
    return { valid: false, errors: missing.map(f => `Falta el campo obligatorio: ${f}`) };
  }
  return { valid: true, errors: [] };
}

module.exports = {
  getAll() { return students; },

  getById(id) { return students.find(s => s.id === id) || null; },

  create(data) {
    const { valid, errors } = validateRequired(data);
    if (!valid) return { error: true, errors };

    const student = {
      id: nextId++,
      name: String(data.name),
      email: String(data.email),
      career: String(data.career),
      phone: String(data.phone),
      average: Number(data.average ?? 0),
      status: String(data.status ?? 'activo'),
      createdAt: new Date().toISOString()
    };
    students.push(student);
    return { error: false, student };
  },

  update(id, data) {
    const idx = students.findIndex(s => s.id === id);
    if (idx === -1) return null;
    const current = students[idx];
    const updated = { ...current, ...data, id };
    students[idx] = updated;
    return updated;
  },

  remove(id) {
    const idx = students.findIndex(s => s.id === id);
    if (idx === -1) return false;
    students.splice(idx, 1);
    return true;
  },

  listByStatus(status) {
    if (!status) return [];
    const wanted = String(status).toLowerCase();
    return students.filter(s => String(s.status).toLowerCase() === wanted);
  },

  listByGrade(min, max) {
    const lo = Number(min ?? 0);
    const hi = Number(max ?? 20);
    return students.filter(s => s.average >= lo && s.average <= hi);
  }
};
