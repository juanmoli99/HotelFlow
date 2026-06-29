import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getStays, finishStay } from '../services/staysService.js';

import { addPayment } from '../services/paymentsService.js';
import { setRoomStatusByNumber } from '../services/roomsService.js';

export function renderCheckout() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
🚪 Check-Out
</h1>



<div id="checkoutList"></div>



</section>


</div>


</div>


`;

  loadCheckout();
}

function loadCheckout() {
  const container = document.getElementById('checkoutList');

  const stays = getStays();

  if (stays.length === 0) {
    container.innerHTML = `

<p>
No hay huéspedes alojados.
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
<th>Salida prevista</th>


<th>
Acción
</th>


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


<td>


<button
onclick="
checkoutGuest(${stay.id})
">

Finalizar

</button>


</td>


</tr>


`
  )
  .join('')}



</table>


`;
}

window.checkoutGuest = function (id) {
  const stays = getStays();

  const stay = stays.find((s) => s.id === id);

  if (!stay) return;

  const amount = prompt('Monto final:');

  if (!amount) {
    return;
  }

  addPayment({
    client: stay.client,

    room: stay.room,

    amount,

    concept: 'Checkout',

    type: 'Ingreso',

    date: new Date().toLocaleDateString(),
  });

  const checkoutDate = new Date().toLocaleDateString();

  finishStay(id);

  setRoomStatusByNumber(stay.room, 'Limpieza');
  loadCheckout();
};
