export function renderReservationModal() {
  return `
  
  
  <div id="reservationModal" class="modal hidden">
  
  
  <div class="modal-box">
  
  
  <div class="modal-header">

<h2>
Nueva Reserva
</h2>


<button 
type="button"
id="closeReservationX">

✖

</button>


</div>
  
  
  
  <form id="reservationForm">
  
  
  <label>
  Cliente
  </label>
  
  <select 
  id="reservationClient"
  required>
  
  </select>
  
  
  
  
  <label>
  Habitación
  </label>
  
  <select
  id="reservationRoom"
  required>
  
  </select>
  
  
  
  <label>
  Entrada
  </label>
  
  <input
  type="date"
  id="reservationCheckin"
  required
  >
  
  
  
  <label>
  Salida
  </label>
  
  <input
  type="date"
  id="reservationCheckout"
  required
  >
  
  
  
  <h3 id="reservationTotal">
  
  Total: $0
  
  </h3>
  
  
  
  <button>
  Guardar Reserva
  </button>
  
  
  <button 
  type="button"
  id="closeReservationModal">
  
  Cancelar
  </button>
  
  
  
  </form>
  
  
  </div>
  
  
  </div>
  
  
  `;
}
