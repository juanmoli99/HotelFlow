import { loadDatabase, saveDatabase } from './storage.js';

export function getStays() {
  return loadDatabase().stays;
}

export function createStay(stay) {
  const db = loadDatabase();

  stay.id = Date.now();

  // Compatibilidad de fechas
  if (!stay.checkin) {
    stay.checkin = stay.date;
  }

  if (!stay.checkout) {
    stay.checkout = '';
  }

  db.stays.push(stay);

  saveDatabase(db);
}
export function finishStay(id, checkoutDate) {
  const db = loadDatabase();

  db.stays = db.stays.filter((stay) => stay.id !== id);

  saveDatabase(db);
}
