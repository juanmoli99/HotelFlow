import { getCurrentUser } from './authService.js';

export function canAccess(module) {
  const user = getCurrentUser();

  if (!user) {
    return false;
  }

  const permissions = {
    Administrador: [
      'dashboard',
      'clients',
      'rooms',
      'reservations',
      'checkin',
      'checkout',
      'cash',
      'users',
      'reports',
      'cleaning',
      'calendar',
      'prices',
    ],

    Recepción: [
      'dashboard',
      'clients',
      'reservations',
      'checkin',
      'checkout',
      'calendar',
    ],

    Limpieza: ['rooms', 'cleaning'],

    Gerencia: ['dashboard', 'cash', 'reports'],
  };

  return permissions[user.role]?.includes(module);
}
