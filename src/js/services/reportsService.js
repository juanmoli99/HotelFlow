import { loadDatabase } from './storage.js';

export function getReports() {
  const db = loadDatabase();

  const totalClients = db.clients.length;

  const occupiedRooms = db.stays.length;

  const totalReservations = db.reservations.length;

  const totalIncome = db.payments.reduce(
    (sum, payment) => sum + Number(payment.amount || 0),

    0
  );

  let clientCounter = {};

  db.stays.forEach((stay) => {
    if (clientCounter[stay.client]) {
      clientCounter[stay.client]++;
    } else {
      clientCounter[stay.client] = 1;
    }
  });

  let favoriteClient = '-';

  let max = 0;

  Object.keys(clientCounter).forEach((client) => {
    if (clientCounter[client] > max) {
      max = clientCounter[client];

      favoriteClient = client;
    }
  });

  return {
    totalClients,

    occupiedRooms,

    totalReservations,

    totalIncome,

    favoriteClient,
  };
}
