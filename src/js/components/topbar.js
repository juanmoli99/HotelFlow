import { getCurrentUser } from '../services/authService.js';

export function renderTopbar() {
  const user = getCurrentUser();

  return `

<header class="topbar">

    <div class="topbar-left">

        <button class="icon-button">

            ☰

        </button>

        <div class="search-box">

            <input
            type="text"
            placeholder="Buscar...">

        </div>

    </div>

    <div class="topbar-right">

        <button class="icon-button">

            🔔

        </button>

        <div class="profile">

            <div class="profile-avatar">

                ${(user?.name || '?').charAt(0).toUpperCase()}

            </div>

            <div class="profile-info">

                <strong>

                    ${user?.name || 'Invitado'}

                </strong>

                <small>

                    ${user?.role || ''}

                </small>

            </div>

        </div>

    </div>

</header>

`;
}
