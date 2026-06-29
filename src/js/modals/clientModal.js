export function renderModal() {
  return `
  
  <div id="modal" class="modal hidden">
  
  
  <div class="modal-box">
  
  
  <h2>
  Nuevo Cliente
  </h2>
  
  
  
  <form id="clientForm">
  
  
  <input 
  name="name"
  placeholder="Nombre completo"
  required
  >
  
  
  <input 
  name="dni"
  placeholder="DNI / Pasaporte"
  required
  >
  
  
  <input 
  name="email"
  placeholder="Email"
  >
  
  
  <input 
  name="phone"
  placeholder="Teléfono"
  >
  
  
  
  <button>
  
  Guardar
  
  </button>
  
  
  </form>
  
  
  
  </div>
  
  
  </div>
  
  
  `;
}
