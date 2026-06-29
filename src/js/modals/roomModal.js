export function renderRoomModal() {
  return `
  
  <div id="roomModal" class="modal hidden">
  
  
  <div class="modal-box">
  
  
  <div class="modal-header">
  
  <h2 id="roomModalTitle">
Nueva habitación
</h2>
  
  
  <button id="closeRoomModal">
  ✖
  </button>
  
  
  </div>
  
  
  
  <form id="roomForm">
  
    <input
  type="hidden"
  name="id"
  id="roomId"
  >
  <input
  name="number"
  placeholder="Número de habitación"
  required
  >
  
  
  <input
  name="type"
  placeholder="Tipo (Individual, Doble, Suite)"
  required
  >
  
  
  <input
  name="floor"
  placeholder="Piso"
  required
  >
  
  
  <input
  name="price"
  type="number"
  placeholder="Precio por noche"
  required
  >
  
  
  <button id="saveRoomButton">
Guardar
</button>
  
  
  </form>
  
  
  </div>
  
  
  </div>
  
  `;
}
