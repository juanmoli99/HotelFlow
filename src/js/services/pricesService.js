import { loadDatabase, saveDatabase } from './storage.js';

export function getPrices() {
  const db = loadDatabase();

  if (!db.roomPrices) {
    db.roomPrices = [];
  }

  // Sincroniza habitaciones reales

  db.rooms.forEach((room) => {
    const exists = db.roomPrices.find((p) => p.room == room.number);

    if (!exists) {
      db.roomPrices.push({
        room: room.number,

        daily: 0,

        monthly: 0,
      });
    }
  });

  // Elimina precios de habitaciones que ya no existen

  db.roomPrices = db.roomPrices.filter((price) =>
    db.rooms.some((room) => room.number == price.room)
  );

  saveDatabase(db);

  return db.roomPrices;
}

export function getRoomPrice(roomNumber) {
  const prices = getPrices();

  return (
    prices.find((p) => p.room == roomNumber) || {
      daily: 0,
      monthly: 0,
    }
  );
}

export function updateRoomPrice(room, data) {
  const db = loadDatabase();

  db.roomPrices = db.roomPrices.map((price) => {
    if (price.room == room) {
      return {
        ...price,

        ...data,
      };
    }

    return price;
  });

  saveDatabase(db);
}
