import { loadDatabase, saveDatabase } from './storage.js';

export function getClients() {
  const db = loadDatabase();

  return db.clients;
}

export function addClient(client) {
  const db = loadDatabase();

  client.id = Date.now();

  db.clients.push(client);

  saveDatabase(db);
}

export function deleteClient(id) {
  const db = loadDatabase();

  db.clients = db.clients.filter((client) => client.id !== id);

  saveDatabase(db);
}
