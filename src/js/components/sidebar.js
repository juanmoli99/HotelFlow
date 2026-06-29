import { navigate } from '../router.js';
import { canAccess } from '../services/permissionsService.js';
import { getCurrentUser } from '../services/authService.js';

export function renderSidebar() {
  const user = getCurrentUser();

  setTimeout(() => {
    document.querySelectorAll('[data-page]').forEach((button) => {
      button.addEventListener('click', () => {
        navigate(button.dataset.page);
      });
    });
  }, 0);

  const menu = [
    {
      page: 'dashboard',
      icon: '📊',
      name: 'Dashboard',
    },
    {
      page: 'clients',
      icon: '👥',
      name: 'Clientes',
    },
    {
      page: 'rooms',
      icon: '🛏️',
      name: 'Habitaciones',
    },
    {
      page: 'reservations',
      icon: '📅',
      name: 'Reservas',
    },
    {
      page: 'checkin',
      icon: '🛎️',
      name: 'Check-In',
    },
    {
      page: 'checkout',
      icon: '🚪',
      name: 'Check-Out',
    },
    {
      page: 'cash',
      icon: '💰',
      name: 'Caja',
    },
    {
      page: 'prices',
      icon: '💲',
      name: 'Valores',
    },
    {
      page: 'reports',
      icon: '📈',
      name: 'Reportes',
    },
    {
      page: 'cleaning',
      icon: '🧹',
      name: 'Limpieza',
    },
    {
      page: 'users',
      icon: '👤',
      name: 'Usuarios',
    },
    {
      page: 'settings',
      icon: '⚙️',
      name: 'Configuración',
    },
  ];

  return `
<aside class="sidebar">

    <div class="logo">
        🏨
        <div>
            <strong>HotelFlow</strong>
            <small>PMS</small>
        </div>
    </div>

    <nav class="menu">

        ${menu
          .filter((item) => canAccess(item.page))
          .map(
            (item) => `
<button
class="menu-item"
data-page="${item.page}">

<span class="menu-icon">
${item.icon}
</span>

<span>
${item.name}
</span>

</button>
`
          )
          .join('')}

    </nav>

    <div class="sidebar-footer">

        <div class="user-card">

            <div class="user-avatar">
                ${(user?.name || '?').charAt(0).toUpperCase()}
            </div>

            <div class="user-info">

                <strong>
                    ${user?.name || 'Invitado'}
                </strong>

                <small>
                    ${user?.role || ''}
                </small>

            </div>

        </div>

    </div>

</aside>
`;
}
