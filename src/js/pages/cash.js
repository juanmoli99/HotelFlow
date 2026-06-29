import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getCashMovements, addCashMovement } from '../services/cashService.js';

export function renderCash() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
💰 Caja
</h1>



<div class="client-actions">


<button id="newIncome">

+ Nuevo ingreso

</button>


<button id="newExpense">

- Nuevo egreso

</button>


</div>



<div id="cashSummary"></div>

<div id="cashList"></div>



</section>


</div>


</div>


`;

  loadCash();

  document
    .getElementById('newIncome')
    .addEventListener('click', () => createMovement('Ingreso'));

  document
    .getElementById('newExpense')
    .addEventListener('click', () => createMovement('Egreso'));
}

function loadCash() {
  const container = document.getElementById('cashList');

  // Ahora usamos una sola fuente

  const movements = getCashMovements();

  if (movements.length === 0) {
    container.innerHTML = `

<p>
No existen movimientos.
</p>

`;

    return;
  }

  const income = movements
    .filter((m) => m.type === 'Ingreso' || !m.type)
    .reduce((sum, m) => sum + Number(m.amount || 0), 0);

  const expenses = movements
    .filter((m) => m.type === 'Egreso')
    .reduce((sum, m) => sum + Number(m.amount || 0), 0);

  const balance = income - expenses;

  loadCashSummary(movements);

  container.innerHTML = `



<div class="cards">


<div class="card">

<h3>
🟢 Ingresos
</h3>

<strong>
$${income}
</strong>

</div>




<div class="card">

<h3>
🔴 Egresos
</h3>

<strong>
$${expenses}
</strong>

</div>




<div class="card">

<h3>
📊 Balance
</h3>

<strong>
$${balance}
</strong>

</div>


</div>




<table class="data-table">


<tr>

<th>
Concepto
</th>

<th>
Tipo
</th>

<th>
Cliente
</th>

<th>
Monto
</th>

<th>
Fecha
</th>

</tr>



${movements
  .map(
    (m) => `


<tr>


<td>
${m.concept || 'Hospedaje'}
</td>



<td>

${m.type === 'Egreso' ? '🔴 Egreso' : '🟢 Ingreso'}

</td>



<td>
${m.client || '-'}
</td>



<td>
$${m.amount}
</td>



<td>
${m.date || ''}
</td>



</tr>


`
  )
  .join('')}



</table>



`;
}

function loadCashSummary(movements) {
  const today = new Date().toLocaleDateString();

  const month = new Date().getMonth();

  const year = new Date().getFullYear();

  const todayIncome = movements
    .filter((m) => m.date === today)
    .reduce((sum, m) => sum + Number(m.amount || 0), 0);

  const monthIncome = movements
    .filter((m) => {
      if (!m.date) return false;

      const date = new Date(m.date);

      return date.getMonth() === month && date.getFullYear() === year;
    })
    .reduce((sum, m) => sum + Number(m.amount || 0), 0);

  const totalIncome = movements.reduce(
    (sum, m) => sum + Number(m.amount || 0),
    0
  );

  document.getElementById('cashSummary').innerHTML = `


<div class="cards">


<div class="card">

<h3>
💰 Ingresos hoy
</h3>

<strong>
$${todayIncome}
</strong>

</div>




<div class="card">

<h3>
📅 Ingresos del mes
</h3>

<strong>
$${monthIncome}
</strong>

</div>




<div class="card">

<h3>
📈 Total histórico
</h3>

<strong>
$${totalIncome}
</strong>

</div>


</div>


`;
}

function createMovement(type) {
  const concept = prompt(
    type === 'Ingreso' ? 'Concepto del ingreso:' : 'Concepto del gasto:'
  );

  const amount = prompt('Monto:');

  if (!amount) {
    return;
  }

  addCashMovement({
    concept,

    amount,

    type,

    date: new Date().toLocaleDateString(),
  });

  loadCash();
}
