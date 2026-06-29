import { loadDatabase, saveDatabase } from './storage.js';

export function getPayments() {
  return loadDatabase().payments;
}

export function addPayment(payment) {
  const db = loadDatabase();

  payment.id = Date.now();

  db.payments.push(payment);

  saveDatabase(db);
}
