import { loadDatabase, saveDatabase } from './storage.js';
const defaultRooms = [
  {
    id: 1,
    number: '101',
    type: 'Individual',
    floor: '1',
    price: 50,
    status: 'Disponible',
  },

  {
    id: 2,
    number: '102',
    type: 'Doble',
    floor: '1',
    price: 80,
    status: 'Ocupada',
  },

  {
    id: 3,
    number: '201',
    type: 'Suite',
    floor: '2',
    price: 150,
    status: 'Limpieza',
  },

  {
    id: 4,
    number: '202',
    type: 'Doble',
    floor: '2',
    price: 80,
    status: 'Mantenimiento',
  },
];

export function getRooms() {
  const db = loadDatabase();

  if (!db.rooms) {
    db.rooms = defaultRooms;

    saveDatabase(db);
  }

  return db.rooms;
}

export function updateRoomStatus(id, status) {
  const db = loadDatabase();

  db.rooms = db.rooms.map((room) => {
    if (room.id === id) {
      room.status = status;
    }

    return room;
  });

  saveDatabase(db);
}

export function addRoom(room) {
  const db = loadDatabase();

  room.id = Date.now();

  db.rooms.push(room);

  saveDatabase(db);
}
export function setRoomStatusByNumber(number, status) {
  const db = loadDatabase();

  db.rooms = db.rooms.map((room) => {
    if (room.number == number) {
      room.status = status;
    }

    return room;
  });

  saveDatabase(db);
}

export function getAvailableRooms() {
  const rooms = getRooms();

  return rooms.filter((room) => room.status === 'Disponible');
}

export function deleteRoom(id) {
  const db = loadDatabase();

  db.rooms = db.rooms.filter((room) => room.id !== id);

  saveDatabase(db);
}

export function updateRoom(id, data) {
  const db = loadDatabase();

  db.rooms = db.rooms.map((room) => {
    if (room.id === id) {
      return {
        ...room,
        ...data,
      };
    }

    return room;
  });

  saveDatabase(db);
}

export function getAvailableRoomsByDate(checkin, checkout) {
  const db = loadDatabase();

  const newStart = new Date(checkin);
  const newEnd = new Date(checkout);

  return db.rooms.filter((room) => {
    // Mantenimiento nunca disponible

    if (room.status === 'Mantenimiento') {
      return false;
    }

    const conflict = db.reservations.some((reservation) => {
      if (reservation.room !== room.number) {
        return false;
      }

      if (reservation.status === 'Cancelada') {
        return false;
      }

      const existingStart = new Date(reservation.checkin);

      const existingEnd = new Date(reservation.checkout);

      return newStart < existingEnd && newEnd > existingStart;
    });

    return !conflict;
  });
}

export function getRoomsAvailabilityByDate(checkin, checkout) {
  const db = loadDatabase();

  const newStart = new Date(checkin);
  const newEnd = new Date(checkout);

  return db.rooms.map((room) => {
    let available = true;

    let reason = 'Disponible';

    if (room.status === 'Mantenimiento') {
      available = false;

      reason = 'En mantenimiento';
    }

    const conflict = db.reservations.find((reservation) => {
      if (reservation.room !== room.number) {
        return false;
      }

      if (reservation.status === 'Cancelada') {
        return false;
      }

      const existingStart = new Date(reservation.checkin);

      const existingEnd = new Date(reservation.checkout);

      return newStart < existingEnd && newEnd > existingStart;
    });

    if (conflict) {
      available = false;

      reason = `Ocupada hasta ${conflict.checkout}`;
    }

    return {
      ...room,

      available,

      reason,
    };
  });
}

console.log(getRoomsAvailabilityByDate('2026-07-01', '2026-07-05'));
