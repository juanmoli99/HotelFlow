import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';
import { renderReservationModal } from '../modals/reservationModal.js';
import { getRoomPrice } from '../services/pricesService.js';

import {
  getReservations,
  addReservation,
  deleteReservation,
  updateReservationStatus,
  checkReservationAvailability,
} from '../services/reservationsService.js';

import { createStay } from '../services/staysService.js';

import {
  setRoomStatusByNumber,
  getRoomsAvailabilityByDate,
} from '../services/roomsService.js';

import { getClients } from '../services/clientsService.js';

import {
  calculateNights,
  calculateReservationTotal,
} from '../services/reservationUtils.js';

export function renderReservations() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
📅 Reservas
</h1>



<div class="client-actions">


<button id="openReservation">

+ Nueva reserva

</button>


</div>



<div id="reservationList"></div>



</section>


</div>


</div>



${renderReservationModal()}


`;

  loadReservations();

  document
    .getElementById('openReservation')
    .addEventListener('click', openReservationModal);

  document
    .getElementById('reservationForm')
    .addEventListener('submit', saveReservation);
  document
    .getElementById('closeReservationModal')
    .addEventListener('click', closeReservationModal);
  document
    .getElementById('closeReservationX')
    .addEventListener('click', closeReservationModal);
}

function loadReservations() {
  const container = document.getElementById('reservationList');

  const reservations = getReservations();

  if (reservations.length === 0) {
    container.innerHTML = `

<p>
No existen reservas registradas.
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


<th>
Entrada
</th>


<th>
Salida
</th>


<th>
Total
</th>


<th>
Estado
</th>


<th>
Acción
</th>


</tr>



${reservations
  .map(
    (res) => `


<tr>


<td>
${res.client}
</td>


<td>
${res.room}
</td>


<td>
${res.checkin}
</td>


<td>
${res.checkout}
</td>


<td>
$${res.total || 0}
</td>


<td>
${res.status}
</td>



<td>


${
  res.status === 'Confirmada'
    ? `
<button onclick="
reservationCheckin(${res.id})
">
Check-In
</button>
`
    : ''
}



<button onclick="
removeReservation(${res.id})
">

Eliminar

</button>


</td>


</tr>


`
  )
  .join('')}



</table>


`;
}

function openReservationModal() {
  const modal = document.getElementById('reservationModal');

  modal.classList.remove('hidden');

  loadReservationOptions();
}

function loadReservationOptions() {
  const clientSelect = document.getElementById('reservationClient');

  const roomSelect = document.getElementById('reservationRoom');

  const clients = getClients();

  const checkin = document.getElementById('reservationCheckin')?.value;

  const checkout = document.getElementById('reservationCheckout')?.value;

  let rooms = [];

  // Cargar clientes siempre

  clientSelect.innerHTML = clients
    .map(
      (client) => `

<option value="${client.name}">
${client.name}
</option>

`
    )
    .join('');

  // Si no hay fechas todavía

  if (!checkin || !checkout) {
    roomSelect.innerHTML = `

<option value="">
Seleccione fecha de entrada y salida
</option>

`;

    return;
  }

  // Obtener habitaciones con estado por fecha

  rooms = getRoomsAvailabilityByDate(checkin, checkout);

  // Solo mostramos las disponibles

  const availableRooms = rooms.filter(
    (room) => room.available && getRoomPrice(room.number).daily > 0
  );
  if (availableRooms.length === 0) {
    roomSelect.innerHTML = `
  
  <option value="">
  No hay habitaciones con tarifa configurada
  </option>
  
  `;

    return;
  }

  roomSelect.innerHTML = availableRooms
    .map(
      (room) => `

<option
value="${room.number}"
data-price="${getRoomPrice(room.number).daily}">

Habitación ${room.number}
-
${room.type}
(${room.reason})
-
($${getRoomPrice(room.number).daily}/noche)
</option>

`
    )
    .join('');
}

document.addEventListener('change', (e) => {
  if (
    e.target.id === 'reservationCheckin' ||
    e.target.id === 'reservationCheckout'
  ) {
    loadReservationOptions();

    const roomSelect = document.getElementById('reservationRoom');

    // Si la habitación elegida ya no existe en las disponibles
    // limpiamos la selección

    const selectedRoom = roomSelect.value;

    const exists = [...roomSelect.options].some(
      (option) => option.value === selectedRoom
    );

    if (!exists) {
      roomSelect.value = '';

      document.getElementById('reservationTotal').innerHTML = `
      Total: $0
      `;
    }
  }

  if (
    e.target.id === 'reservationCheckin' ||
    e.target.id === 'reservationCheckout' ||
    e.target.id === 'reservationRoom'
  ) {
    calculateTotal();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'reservationCheckin') {
    const checkout = document.getElementById('reservationCheckout');

    checkout.min = e.target.value;

    if (checkout.value && checkout.value <= e.target.value) {
      checkout.value = '';
    }
  }
});

function calculateTotal() {
  const roomSelect = document.getElementById('reservationRoom');

  const checkin = document.getElementById('reservationCheckin').value;

  const checkout = document.getElementById('reservationCheckout').value;

  if (!roomSelect.value || !checkin || !checkout) {
    document.getElementById('reservationTotal').innerHTML = `
    Total: $0
    `;

    return;
  }

  const total = calculateReservationTotal(roomSelect.value, checkin, checkout);

  document.getElementById('reservationTotal').innerHTML = `
  Total: $${total}
  `;
}

function saveReservation(e) {
  e.preventDefault();

  const client = document.getElementById('reservationClient').value;

  const room = document.getElementById('reservationRoom').value;

  const roomPrice = getRoomPrice(room);

  if (roomPrice.daily <= 0) {
    alert('Esta habitación no tiene tarifa configurada');

    return;
  }

  const checkin = document.getElementById('reservationCheckin').value;

  const checkout = document.getElementById('reservationCheckout').value;

  const price = Number(
    document.getElementById('reservationRoom').selectedOptions[0].dataset.price
  );

  const nights = calculateNights(checkin, checkout);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(checkin);
  const endDate = new Date(checkout);

  if (startDate < today) {
    alert('La fecha de entrada no puede ser anterior a hoy');

    return;
  }

  if (endDate <= startDate) {
    alert('La fecha de salida debe ser posterior a la entrada');

    return;
  }

  if (nights <= 0) {
    alert('La reserva debe tener al menos una noche');

    return;
  }

  const available = checkReservationAvailability(room, checkin, checkout);

  if (!available) {
    alert('La habitación no está disponible en esas fechas');

    return;
  }

  addReservation({
    client,

    room,

    checkin,

    checkout,

    nights,

    total: calculateReservationTotal(room, checkin, checkout),

    status: 'Confirmada',
  });

  document.getElementById('reservationModal').classList.add('hidden');

  loadReservations();
}

window.removeReservation = function (id) {
  deleteReservation(id);

  loadReservations();
};

window.reservationCheckin = function (id) {
  const reservations = getReservations();

  const reservation = reservations.find((r) => r.id === id);

  if (!reservation) return;

  createStay({
    client: reservation.client,

    room: reservation.room,

    checkin: reservation.checkin,

    checkout: reservation.checkout,
  });

  setRoomStatusByNumber(reservation.room, 'Ocupada');

  updateReservationStatus(id, 'Completada');

  loadReservations();
};

function closeReservationModal() {
  document.getElementById('reservationModal').classList.add('hidden');
}
