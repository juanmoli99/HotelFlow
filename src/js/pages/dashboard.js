import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getDashboardStats } from '../services/dashboardService.js';

export function renderDashboard() {
  const app = document.getElementById('app');

  const stats = getDashboardStats();

  app.innerHTML = `

<div class="layout">

    ${renderSidebar()}

    <div class="main">

        ${renderTopbar()}

        <section class="dashboard">

            <div class="page-header">

                <div class="page-title">

                    <div class="page-icon">
                        📊
                    </div>

                    <div>

                        <h1>Dashboard</h1>

                        <p>
                            Bienvenido nuevamente. Aquí tienes un resumen del hotel.
                        </p>

                    </div>

                </div>

            </div>

            <div class="stats-grid">

                <div class="stat-card">

                    <div class="stat-icon">👥</div>

                    <div class="stat-content">

                        <span>Clientes</span>

                        <strong>${stats.clients}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">🛏️</div>

                    <div class="stat-content">

                        <span>Habitaciones ocupadas</span>

                        <strong>${stats.occupiedRooms}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">📅</div>

                    <div class="stat-content">

                        <span>Reservas activas</span>

                        <strong>${stats.reservations}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">💰</div>

                    <div class="stat-content">

                        <span>Ingresos</span>

                        <strong>$${stats.income}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">🏨</div>

                    <div class="stat-content">

                        <span>Habitaciones</span>

                        <strong>${stats.totalRooms}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">✅</div>

                    <div class="stat-content">

                        <span>Disponibles</span>

                        <strong>${stats.availableRooms}</strong>

                    </div>

                </div>

                <div class="stat-card">

                    <div class="stat-icon">📈</div>

                    <div class="stat-content">

                        <span>Ocupación</span>

                        <strong>${stats.occupation}%</strong>

                    </div>

                </div>

            </div>

            <div class="dashboard-columns">

                <div class="card">

                    <h2>🛎️ Próximos Check-In</h2>

                    <div class="dashboard-list">

                        ${
                          stats.upcomingCheckins.length
                            ? stats.upcomingCheckins
                                .map(
                                  (r) => `
                                <div class="dashboard-item">

                                    <strong>${r.client}</strong>

                                    <span>
                                        Habitación ${r.room}
                                    </span>

                                    <small>${r.checkin}</small>

                                </div>
                            `
                                )
                                .join('')
                            : `
                                <div class="empty-state">
                                    No hay próximos ingresos.
                                </div>
                            `
                        }

                    </div>

                </div>

                <div class="card">

                    <h2>🚪 Próximos Check-Out</h2>

                    <div class="dashboard-list">

                        ${
                          stats.upcomingCheckouts.length
                            ? stats.upcomingCheckouts
                                .map(
                                  (s) => `
                                <div class="dashboard-item">

                                    <strong>${s.client}</strong>

                                    <span>
                                        Habitación ${s.room}
                                    </span>

                                </div>
                            `
                                )
                                .join('')
                            : `
                                <div class="empty-state">
                                    No hay check-outs pendientes.
                                </div>
                            `
                        }

                    </div>

                </div>

            </div>

        </section>

    </div>

</div>

`;
}
