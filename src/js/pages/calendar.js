import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getReservations } from '../services/reservationsService.js';
import { getRooms } from '../services/roomsService.js';
import { isDateBetween } from '../services/reservationUtils.js';

function getRoomStatus(room, reservations, date) {
  const reservation = reservations.find(
    (r) =>
      r.room === room.number &&
      (r.status === 'Confirmada' || r.status === 'Completada') &&
      isDateBetween(date, r.checkin, r.checkout)
  );

  if (reservation) {
    return 'Ocupada';
  }

  return room.status;
}

export function renderCalendar() {
  const app = document.getElementById('app');

  const reservations = getReservations();

  const rooms = getRooms();

  const selectedDate =
    document.getElementById('calendarDate')?.value ||
    new Date().toISOString().split('T')[0];

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
🗓️ Calendario de ocupación
</h1>



<div class="calendar-filter">

<label>
Seleccionar fecha:
</label>


<input 
type="date"
id="calendarDate"
value="${selectedDate}"
>


</div>




<div class="calendar-table">


<div class="calendar-header">

<div>
Habitación
</div>

<div>
Estado
</div>

<div>
Cliente
</div>

<div>
Fechas
</div>

</div>




${rooms
  .map((room) => {
    const roomReservations = reservations.filter(
      (r) =>
        r.room === room.number &&
        (r.status === 'Confirmada' || r.status === 'Completada') &&
        isDateBetween(selectedDate, r.checkin, r.checkout)
    );

    const status = getRoomStatus(room, reservations, selectedDate);

    return `


    <div class="calendar-row status-${status}">

<div>

<strong>
Hab ${room.number}
</strong>


<br>


<span>
${room.type}
</span>


</div>



<div>


${
  status === 'Ocupada'
    ? '🔴 Ocupada'
    : status === 'Limpieza'
    ? '🟡 Limpieza'
    : status === 'Mantenimiento'
    ? '⚫ Mantenimiento'
    : '🟢 Disponible'
}



</div>




<div>


${
  roomReservations.length
    ? roomReservations.map((r) => r.client).join('<br>')
    : '-'
}


</div>




<div>


${
  roomReservations.length
    ? roomReservations.map((r) => `${r.checkin} → ${r.checkout}`).join('<br>')
    : '-'
}


</div>




</div>


`;
  })
  .join('')}




</div>



</section>


</div>


</div>


`;

  document
    .getElementById('calendarDate')
    .addEventListener('change', renderCalendar);
}
