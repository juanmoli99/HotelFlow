import { renderSidebar } from '../components/sidebar.js';
import { renderTopbar } from '../components/topbar.js';

import { getUsers, addUser } from '../services/usersService.js';

export function renderUsers() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="layout">


${renderSidebar()}



<div class="main">


${renderTopbar()}



<section class="dashboard">


<h1>
👤 Usuarios
</h1>



<div class="client-actions">


<button id="newUser">

+ Nuevo empleado

</button>


</div>



<div id="userList"></div>



</section>


</div>


</div>


`;

  loadUsers();

  document.getElementById('newUser').addEventListener('click', createUser);
}

function loadUsers() {
  const container = document.getElementById('userList');

  const users = getUsers();

  container.innerHTML = `


<table class="data-table">


<tr>

<th>
Usuario
</th>

<th>
Rol
</th>

</tr>



${users
  .map(
    (user) => `


<tr>


<td>
${user.username}
</td>


<td>
${user.role}
</td>


</tr>


`
  )
  .join('')}



</table>


`;
}

function createUser() {
  const username = prompt('Nombre de usuario:');

  const password = prompt('Contraseña:');

  const role = prompt('Rol: Administrador / Recepción / Limpieza / Gerencia');

  if (username && password) {
    addUser({
      username,

      password,

      role,
    });

    loadUsers();
  }
}
