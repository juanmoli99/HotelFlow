import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getPrices, updateRoomPrice } from '../services/pricesService.js';

export function renderPrices() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
⚙️ Valores de habitaciones
</h1>



<div id="pricesTable"></div>



</section>


</div>


</div>


`;

  loadPrices();
}

function loadPrices() {
  const container = document.getElementById('pricesTable');

  const prices = getPrices();

  container.innerHTML = `


<table class="data-table">


<tr>

<th>
Habitación
</th>

<th>
Precio día
</th>

<th>
Precio mes
</th>

<th>
Acción
</th>

</tr>



${prices
  .map(
    (price) => `


<tr>


<td>
Habitación ${price.room}
</td>



<td>

<input
type="number"
id="daily-${price.room}"
value="${price.daily}"
>

</td>




<td>

<input
type="number"
id="monthly-${price.room}"
value="${price.monthly}"
>

</td>



<td>

<button
onclick="savePrice('${price.room}')"
>

Guardar

</button>

</td>



</tr>


`
  )
  .join('')}



</table>


`;
}

window.savePrice = function (room) {
  const daily = document.getElementById(`daily-${room}`).value;

  const monthly = document.getElementById(`monthly-${room}`).value;

  updateRoomPrice(room, {
    daily: Number(daily),
    monthly: Number(monthly),
  });

  alert('Precio actualizado');
};
