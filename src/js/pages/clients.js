import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';
import { renderModal } from '../modals/clientModal.js';
import { renderTable } from '../components/table.js';

import {
  getClients,
  addClient,
  deleteClient,
} from '../services/clientsService.js';

export function renderClients() {
  const app = document.getElementById('app');

  app.innerHTML = `

    <div class="layout">


        ${renderSidebar()}


        <div class="main">


            ${renderTopbar()}


            <section class="dashboard">


                <h1>
                    👥 Clientes
                </h1>



                <div class="client-actions">


                    <input
                    id="searchClient"
                    placeholder="Buscar cliente..."
                    >



                    <button id="openModal">

                    + Nuevo cliente

                    </button>


                </div>



                <div id="clientTable"></div>


            </section>


        </div>


    </div>


    ${renderModal()}


    `;

  loadClients();

  document.getElementById('openModal').addEventListener('click', () => {
    document.getElementById('modal').classList.remove('hidden');
  });

  document.getElementById('clientForm').addEventListener('submit', saveClient);

  document
    .getElementById('searchClient')
    .addEventListener('input', loadClients);
}

function loadClients() {
  const container = document.getElementById('clientTable');

  if (!container) return;

  let clients = getClients();

  const search = document.getElementById('searchClient')?.value.toLowerCase();

  if (search) {
    clients = clients.filter((client) =>
      client.name.toLowerCase().includes(search)
    );
  }

  if (clients.length === 0) {
    container.innerHTML = `

        <p>
        No hay clientes registrados.
        </p>

        `;

    return;
  }

  const rows = clients
    .map(
      (client) => `


        <tr>


            <td>
            ${client.name}
            </td>


            <td>
            ${client.dni}
            </td>


            <td>
            ${client.phone}
            </td>


            <td>

            <button
            onclick="removeClient(${client.id})">

            Eliminar

            </button>

            </td>


        </tr>


    `
    )
    .join('');

  container.innerHTML = renderTable(
    ['Nombre', 'DNI', 'Teléfono', 'Acciones'],

    rows
  );
}

function saveClient(e) {
  e.preventDefault();

  const form = e.target;

  const data = new FormData(form);

  addClient({
    name: data.get('name'),

    dni: data.get('dni'),

    email: data.get('email'),

    phone: data.get('phone'),
  });

  form.reset();

  document.getElementById('modal').classList.add('hidden');

  loadClients();
}

window.removeClient = function (id) {
  deleteClient(id);

  loadClients();
};
