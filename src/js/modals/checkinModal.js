export function renderCheckinModal() {
  return `

<div id="checkinModal" class="modal hidden">

  <div class="modal-box">

    <div class="modal-header">

      <h2>Nuevo Check-In</h2>

      <button id="closeCheckinX">✖</button>

    </div>

    <form id="checkinForm">

      <select id="checkinClient" required>

      </select>

      <select id="checkinRoom" required>

      </select>

      <input
        id="checkinCheckout"
        type="date"
        required
      >

      <div style="display:flex;gap:10px;justify-content:flex-end;">

        <button
          type="button"
          id="closeCheckin"
        >
          Cancelar
        </button>

        <button type="submit">
          Registrar
        </button>

      </div>

    </form>

  </div>

</div>

`;
}
