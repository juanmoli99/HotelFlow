import { loadDatabase, saveDatabase } from './storage.js';

console.log('usersService cargado');

export function getUsers() {
  const db = loadDatabase();

  console.log('Base de datos:', db);

  return db.users || [];
}

export function addUser(user) {
  const db = loadDatabase();

  if (!db.users) {
    db.users = [];
  }

  user.id = Date.now();

  db.users.push(user);

  saveDatabase(db);
}

export function findUser(username, password) {
  const users = getUsers();

  console.log('Buscando:', username, password);

  console.log('Usuarios encontrados:', users);

  return users.find(
    (user) => user.username === username && user.password === password
  );
}
