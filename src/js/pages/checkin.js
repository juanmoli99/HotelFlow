import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';
import { renderCheckinModal } from '../modals/checkinModal.js';
import { setRoomStatusByNumber } from '../services/roomsService.js';
import { getClients } from '../services/clientsService.js';
import { getRooms } from '../services/roomsService.js';
import { createStay, getStays } from '../services/staysService.js';

export function renderCheckin() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
🛎️ Check-In
</h1>



<div class="client-actions">


<button id="newCheckin">

Nuevo Check-In

</button>


</div>



<div id="stayList"></div>



</section>



</div>


</div>

${renderCheckinModal()}
`;

  loadStays();

  document
    .getElementById('newCheckin')
    .addEventListener('click', openCheckinModal);

  document
    .getElementById('closeCheckin')
    .addEventListener('click', closeCheckinModal);

  document
    .getElementById('closeCheckinX')
    .addEventListener('click', closeCheckinModal);

  document
    .getElementById('checkinForm')
    .addEventListener('submit', saveCheckin);
}

function loadStays() {
  const container = document.getElementById('stayList');

  const stays = getStays();

  if (stays.length === 0) {
    container.innerHTML = `

<p>
No hay huéspedes registrados.
</p>

`;

    return;
  }

  container.innerHTML = `


<table class="data-table">


<tr>

<th>
Cliente
</th>


<th>
Habitación
</th>


<th>Entrada</th>

<th>Salida</th>


</tr>



${stays
  .map(
    (stay) => `


<tr>


<td>
${stay.client}
</td>


<td>
${stay.room}
</td>


<td>
${stay.checkin}
</td>

<td>
${stay.checkout}
</td>


</tr>


`
  )
  .join('')}



</table>


`;
}

function openCheckinModal() {
  document.getElementById('checkinModal').classList.remove('hidden');

  loadCheckinOptions();
}

function closeCheckinModal() {
  document.getElementById('checkinModal').classList.add('hidden');
}

function loadCheckinOptions() {
  const clientSelect = document.getElementById('checkinClient');

  const roomSelect = document.getElementById('checkinRoom');

  const clients = getClients();

  const rooms = getRooms().filter((room) => room.status === 'Disponible');

  clientSelect.innerHTML = clients
    .map(
      (client) => `
      <option value="${client.name}">
        ${client.name}
      </option>
    `
    )
    .join('');

  roomSelect.innerHTML = rooms
    .map(
      (room) => `
      <option value="${room.number}">
        Habitación ${room.number} - ${room.type}
      </option>
    `
    )
    .join('');
}

function saveCheckin(e) {
  e.preventDefault();

  const client = document.getElementById('checkinClient').value;

  const room = document.getElementById('checkinRoom').value;

  const checkout = document.getElementById('checkinCheckout').value;

  createStay({
    client,

    room,

    checkin: new Date().toLocaleDateString(),

    checkout,
  });

  setRoomStatusByNumber(room, 'Ocupada');

  closeCheckinModal();

  loadStays();
}

function newCheckin() {
  const client = prompt('Nombre huésped:');

  const room = prompt('Habitación:');

  const checkout = prompt('Fecha de salida (DD/MM/AAAA):');

  if (!client || !room || !checkout) {
    alert('Debe completar todos los datos');

    return;
  }

  createStay({
    client,

    room,

    checkin: new Date().toLocaleDateString(),

    checkout,
  });

  loadStays();
}
