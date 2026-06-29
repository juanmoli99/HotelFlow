import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';
import { getChartData } from '../services/chartsService.js';
import { getReports } from '../services/reportsService.js';

export function renderReports() {
  const app = document.getElementById('app');

  const data = getReports();

  const chart = getChartData();

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
📈 Reportes
</h1>




<div class="cards">



<div class="card">

<h3>
Clientes
</h3>

<strong>
${data.totalClients}
</strong>

</div>




<div class="card">

<h3>
Habitaciones ocupadas
</h3>

<strong>
${data.occupiedRooms}
</strong>

</div>




<div class="card">

<h3>
Reservas
</h3>

<strong>
${data.totalReservations}
</strong>

</div>




<div class="card">

<h3>
Ingresos
</h3>

<strong>
$${data.totalIncome}
</strong>

</div>


</div>




<div class="card">


<h3>
⭐ Cliente frecuente
</h3>


<p>

${data.favoriteClient}

</p>


</div>




<div class="card">


<h3>
📊 Ingresos por mes
</h3>



<canvas id="incomeChart"></canvas>



</div>




</section>


</div>


</div>


`;

  setTimeout(() => {
    const canvas = document.getElementById('incomeChart');

    if (canvas) {
      new Chart(canvas, {
        type: 'bar',

        data: {
          labels: chart.months,

          datasets: [
            {
              label: 'Ingresos',

              data: chart.income,
            },
          ],
        },

        options: {
          responsive: true,

          plugins: {
            legend: {
              display: true,
            },
          },
        },
      });
    }
  }, 100);
}
