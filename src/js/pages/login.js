import { navigate } from '../router.js';

import { findUser } from '../services/usersService.js';

export function renderLogin() {
  const app = document.getElementById('app');

  app.innerHTML = `


<div class="login-container">


<div class="login-card">


<h1>
🏨 HotelFlow
</h1>


<p>
Sistema Hotelero
</p>



<form id="loginForm">


<input
id="username"
placeholder="Usuario"
required
>



<input
id="password"
type="password"
placeholder="Contraseña"
required
>



<button>
Ingresar
</button>


<p id="error"></p>


</form>



</div>


</div>


`;

  document.getElementById('loginForm').addEventListener('submit', login);
}

function login(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;

  const password = document.getElementById('password').value;
  console.log('Intentando login');
  const user = findUser(username, password);

  if (user) {
    console.log('Usuarion Encontrado:', user);
    const savedUser = JSON.stringify(user);

    console.log('Guardando:', savedUser);

    localStorage.setItem('currentUser', savedUser);

    console.log('Después de guardar:', localStorage.getItem('currentUser'));

    navigate('dashboard');
  } else {
    document.getElementById('error').innerHTML = 'Usuario incorrecto';
  }
}
