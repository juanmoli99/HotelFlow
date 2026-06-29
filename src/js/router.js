import { renderLogin } from './pages/login.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderClients } from './pages/clients.js';
import { renderRooms } from './pages/rooms.js';
import { renderReservations } from './pages/reservations.js';
import { renderCheckin } from './pages/checkin.js';
import { renderCheckout } from './pages/checkout.js';
import { renderCash } from './pages/cash.js';
import { getCurrentUser } from './services/authService.js';
import { renderUsers } from './pages/users.js';
import { canAccess } from './services/permissionsService.js';
import { renderReports } from './pages/reports.js';
import { renderCleaning } from './pages/cleaning.js';
import { renderCalendar } from './pages/calendar.js';
import { renderPrices } from './pages/prices.js';

const routes = {
  login: renderLogin,

  dashboard: renderDashboard,

  clients: renderClients,

  rooms: renderRooms,

  reservations: renderReservations,

  checkin: renderCheckin,

  checkout: renderCheckout,

  cash: renderCash,

  users: renderUsers,

  reports: renderReports,

  cleaning: renderCleaning,

  calendar: renderCalendar,

  prices: renderPrices,
};

export function navigate(page) {
  const publicRoutes = ['login'];

  const user = getCurrentUser();

  if (!user && !publicRoutes.includes(page)) {
    routes.login();

    return;
  }

  if (page !== 'login' && !canAccess(page)) {
    routes.dashboard();

    return;
  }

  const route = routes[page];

  if (route) {
    route();
  } else {
    console.log('Ruta pendiente:', page);
  }
}
