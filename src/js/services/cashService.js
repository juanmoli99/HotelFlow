import { loadDatabase, saveDatabase } from './storage.js';

export function getCashMovements() {
  const db = loadDatabase();

  return db.payments || [];
}

export function addCashMovement(movement) {
  const db = loadDatabase();

  movement.id = Date.now();

  // Si no viene definido, por defecto es ingreso

  if (!movement.type) {
    movement.type = 'Ingreso';
  }

  movement.date = movement.date || new Date().toLocaleDateString();

  db.payments.push(movement);

  saveDatabase(db);
}
