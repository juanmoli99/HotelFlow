import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';
import { renderRoomModal } from '../modals/roomModal.js';
import { getRoomPrice } from '../services/pricesService.js';

import {
  addRoom,
  getRooms,
  updateRoomStatus,
  deleteRoom,
  updateRoom,
} from '../services/roomsService.js';

export function renderRooms() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}


<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
🛏️ Habitaciones
</h1>

<div class="room-actions">

    <input
        id="searchRoom"
        placeholder="Buscar habitación..."
    >

    <button id="newRoom">
        + Nueva habitación
    </button>

</div>

<div class="stats-grid">

    <div id="availableCount"></div>

    <div id="occupiedCount"></div>

    <div id="cleaningCount"></div>

    <div id="maintenanceCount"></div>

</div>

<div class="rooms-grid" id="roomsGrid"></div>


</section>



</div>


</div>


${renderRoomModal()}


`;

  loadRooms();
  document.getElementById('newRoom').addEventListener('click', openRoomModal);
  document.getElementById('searchRoom').addEventListener('input', loadRooms);
  document.getElementById('roomForm').addEventListener('submit', saveRoom);

  document
    .getElementById('closeRoomModal')
    .addEventListener('click', closeRoomModal);
}

function openRoomModal() {
  document.getElementById('roomModal').classList.remove('hidden');
}
function loadRooms() {
  const container = document.getElementById('roomsGrid');

  let rooms = getRooms();

  const search = document.getElementById('searchRoom')?.value.toLowerCase();

  if (search) {
    rooms = rooms.filter(
      (room) =>
        room.number.toLowerCase().includes(search) ||
        room.type.toLowerCase().includes(search)
    );
  }

  const allRooms = getRooms();

  document.getElementById('availableCount').innerHTML = `
<div class="stat-card">
    <div class="stat-icon">🟢</div>
    <div class="stat-content">
        <span>Disponibles</span>
        <strong>${
          allRooms.filter((r) => r.status === 'Disponible').length
        }</strong>
    </div>
</div>
`;

  document.getElementById('occupiedCount').innerHTML = `
<div class="stat-card">

    <div class="stat-icon">
        🔴
    </div>

    <div class="stat-content">

        <span>
            Ocupadas
        </span>

        <strong>
            ${allRooms.filter((r) => r.status === 'Ocupada').length}
        </strong>

    </div>

</div>
`;
  document.getElementById('cleaningCount').innerHTML = `
<div class="stat-card">

    <div class="stat-icon">
        🟡
    </div>

    <div class="stat-content">

        <span>
            Limpieza
        </span>

        <strong>
            ${allRooms.filter((r) => r.status === 'Limpieza').length}
        </strong>

    </div>

</div>
`;
  document.getElementById('maintenanceCount').innerHTML = `
<div class="stat-card">

    <div class="stat-icon">
        ⚫
    </div>

    <div class="stat-content">

        <span>
            Mantenimiento
        </span>

        <strong>
            ${allRooms.filter((r) => r.status === 'Mantenimiento').length}
        </strong>

    </div>

</div>
`;
  container.innerHTML = rooms
    .map(
      (room) => `


<div class="room-card status-${room.status}">


<h2>
Habitación ${room.number}
</h2>



<p>
Tipo: ${room.type}
</p>



<p>
Piso: ${room.floor}
</p>



<p>
Precio día:
$${getRoomPrice(room.number).daily}
</p>

<p>
Precio mes:
$${getRoomPrice(room.number).monthly}
</p>



<div class="room-status">

<strong>

${room.status}

</strong>

${
  room.status === 'Limpieza'
    ? `
<button
class="clean-button"
onclick="changeRoomStatus(${room.id},'Disponible')">
✔ Finalizar limpieza
</button>
`
    : ''
}

</div>

<select
onchange="
changeRoomStatus(${room.id},this.value)
">


<option ${room.status === 'Disponible' ? 'selected' : ''}>
Disponible
</option>


<option ${room.status === 'Ocupada' ? 'selected' : ''}>
Ocupada
</option>


<option ${room.status === 'Limpieza' ? 'selected' : ''}>
Limpieza
</option>


<option ${room.status === 'Mantenimiento' ? 'selected' : ''}>
Mantenimiento
</option>


</select>

<div class="room-buttons">

<button
onclick="editRoom(${room.id})">
✏️ Editar
</button>


<button
onclick="removeRoom(${room.id})">
🗑️ Eliminar
</button>

</div>

</div>



`
    )
    .join('');
}

window.changeRoomStatus = function (id, status) {
  updateRoomStatus(id, status);

  loadRooms();
};

window.removeRoom = function (id) {
  const rooms = getRooms();

  const room = rooms.find((r) => r.id === id);

  if (!room) return;

  const confirmDelete = confirm(`¿Eliminar la habitación ${room.number}?`);

  if (!confirmDelete) return;

  deleteRoom(id);

  loadRooms();
};

window.editRoom = function (id) {
  const rooms = getRooms();

  const room = rooms.find((r) => r.id === id);

  if (!room) return;

  document.getElementById('roomId').value = room.id;

  document.querySelector('[name="number"]').value = room.number;

  document.querySelector('[name="type"]').value = room.type;

  document.querySelector('[name="floor"]').value = room.floor;

  document.querySelector('[name="price"]').value = room.price;

  document.getElementById('roomModalTitle').innerHTML = 'Editar habitación';

  document.getElementById('saveRoomButton').innerHTML = 'Actualizar';

  document.getElementById('roomModal').classList.remove('hidden');
};
function createRoom() {
  const number = prompt('Número de habitación:');

  const type = prompt('Tipo:');

  const floor = prompt('Piso:');

  const price = prompt('Precio por noche:');

  if (number) {
    addRoom({
      number,

      type,

      floor,

      price,

      status: 'Disponible',
    });

    loadRooms();
  }
}

function saveRoom(e) {
  e.preventDefault();

  const form = e.target;

  const data = new FormData(form);

  const id = data.get('id');

  const roomData = {
    number: data.get('number'),

    type: data.get('type'),

    floor: data.get('floor'),

    price: Number(data.get('price')),
  };

  if (id) {
    updateRoom(Number(id), roomData);
  } else {
    addRoom({
      ...roomData,

      status: 'Disponible',
    });
  }

  form.reset();

  document.getElementById('roomModalTitle').innerHTML = 'Nueva habitación';

  document.getElementById('saveRoomButton').innerHTML = 'Guardar';

  closeRoomModal();

  loadRooms();
}

function closeRoomModal() {
  document.getElementById('roomModal').classList.add('hidden');
}
