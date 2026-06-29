import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getRooms, updateRoomStatus } from '../services/roomsService.js';

export function renderCleaning() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
🧹 Limpieza y Mantenimiento
</h1>



<div id="cleaningList"></div>



</section>


</div>


</div>


`;

  loadCleaning();
}

function loadCleaning() {
  const container = document.getElementById('cleaningList');

  const rooms = getRooms().filter(
    (room) => room.status === 'Limpieza' || room.status === 'Mantenimiento'
  );

  if (rooms.length === 0) {
    container.innerHTML = `

<p>
No hay habitaciones pendientes.
</p>

`;

    return;
  }

  container.innerHTML = `


<div class="rooms-grid">


${rooms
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
Estado:
${room.status}
</p>



<button
onclick="
finishCleaning(${room.id})
">

Marcar Disponible

</button>


</div>


`
  )
  .join('')}



</div>


`;
}

window.finishCleaning = function (id) {
  updateRoomStatus(id, 'Disponible');

  loadCleaning();
};
