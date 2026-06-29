const DATABASE_KEY = 'hotelFlowDB';

const defaultDatabase = {
  clients: [],

  reservations: [],

  stays: [],

  payments: [],

  rooms: [],

  users: [
    {
      id: 1,
      username: 'admin',
      password: '1234',
      role: 'Administrador',
    },
  ],
};

export function loadDatabase() {
  let data = localStorage.getItem(DATABASE_KEY);

  if (!data) {
    localStorage.setItem(DATABASE_KEY, JSON.stringify(defaultDatabase));

    return defaultDatabase;
  }

  const database = JSON.parse(data);

  // Si la base existe pero no tiene usuarios
  if (!database.users) {
    database.users = defaultDatabase.users;

    saveDatabase(database);
  }

  return database;
}

export function saveDatabase(data) {
  localStorage.setItem(DATABASE_KEY, JSON.stringify(data));
}

// IMPORTANTE:
// Creamos la base al cargar la aplicación
loadDatabase();
