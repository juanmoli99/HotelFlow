import { loadDatabase, saveDatabase } from './storage.js';

export function getReservations() {
  return loadDatabase().reservations;
}

export function addReservation(reservation) {
  const db = loadDatabase();

  reservation.id = Date.now();

  reservation.created = new Date().toLocaleDateString();

  db.reservations.push(reservation);

  saveDatabase(db);
}

export function deleteReservation(id) {
  const db = loadDatabase();

  db.reservations = db.reservations.filter((r) => r.id !== id);

  saveDatabase(db);
}

export function checkRoomAvailability(room) {
  const db = loadDatabase();

  const roomExists = db.rooms.find((r) => r.number == room);

  if (!roomExists) {
    return {
      available: false,
      message: 'La habitación no existe',
    };
  }

  if (
    roomExists.status === 'Ocupada' ||
    roomExists.status === 'Mantenimiento'
  ) {
    return {
      available: false,
      message: 'La habitación no está disponible',
    };
  }

  return {
    available: true,
  };
}

export function updateReservationStatus(id, status) {
  const db = loadDatabase();

  db.reservations = db.reservations.map((res) => {
    if (res.id === id) {
      res.status = status;
    }

    return res;
  });

  saveDatabase(db);
}

export function checkReservationAvailability(room, checkin, checkout) {
  const db = loadDatabase();

  const newStart = new Date(checkin);

  const newEnd = new Date(checkout);

  // Revisar reservas existentes

  const reservationConflict = db.reservations.some((res) => {
    if (res.room !== room) {
      return false;
    }

    // Reservas canceladas o finalizadas no bloquean

    if (res.status === 'Cancelada') {
      return false;
    }

    const existingStart = new Date(res.checkin);

    const existingEnd = new Date(res.checkout);

    return newStart < existingEnd && newEnd > existingStart;
  });

  if (reservationConflict) {
    return false;
  }

  // Revisar huéspedes alojados actualmente

  const stayConflict = db.stays.some((stay) => {
    if (stay.room !== room) {
      return false;
    }

    if (!stay.checkin || !stay.checkout) {
      return false;
    }

    const stayStart = new Date(stay.checkin);

    const stayEnd = new Date(stay.checkout);

    return newStart < stayEnd && newEnd > stayStart;
  });

  if (stayConflict) {
    return false;
  }

  return true;
}
