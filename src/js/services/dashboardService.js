import { loadDatabase } from './storage.js';

export function getDashboardStats() {
  const db = loadDatabase();

  const totalRooms = db.rooms.length;

  const occupiedRooms = db.rooms.filter(
    (room) => room.status === 'Ocupada'
  ).length;

  const availableRooms = db.rooms.filter(
    (room) => room.status === 'Disponible'
  ).length;

  const clients = db.clients.length;

  const reservations = db.reservations.filter(
    (r) => r.status === 'Confirmada'
  ).length;

  const income = db.payments.reduce(
    (total, payment) => total + Number(payment.amount || 0),

    0
  );

  const occupation =
    totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

  const upcomingCheckins = db.reservations
    .filter((r) => r.status === 'Confirmada')
    .slice(0, 5);

  const upcomingCheckouts = db.stays.slice(0, 5);

  return {
    clients,

    totalRooms,

    occupiedRooms,

    availableRooms,

    reservations,

    income,

    occupation,

    upcomingCheckins,

    upcomingCheckouts,
  };
}
