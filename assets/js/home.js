const menu = document.querySelector('.menu');
const opennMenuBtn = document.querySelector('.open-menu');
const closeMenubtn = document.querySelector('.close-menu');

function tooogleMenu() {
    menu.classList.toggle('menu_opened');
}

opennMenuBtn.addEventListener('click', tooogleMenu);
closeMenubtn.addEventListener('click', tooogleMenu);

// home.js

// Obtener el token y el rol del sessionStorage
const token = sessionStorage.getItem('authToken');
const role = sessionStorage.getItem('authRole');

if (token) {
  console.log('Token encontrado:', token);
  // Ocultar los elementos con los IDs 'induccion-page' y 'administración-page'
  document.getElementById('induccion-page').style.display = 'none';
  document.getElementById('administración-page').style.display = 'none';
} else {
  console.log('No se encontró ningún token');
}

if (role) {
  console.log('Rol encontrado:', role);
  // Aquí puedes usar el rol para mostrar contenido específico según el rol
  if (role === 'admin') {
    console.log('Usuario es administrador');
    // Mostrar contenido específico para administrador
  } else if (role === 'empleado') {
    console.log('Usuario es empleado');
    // Mostrar contenido específico para empleado
    document.getElementById('administración-page').style.display = 'none';
  }
} else {
  console.log('No se encontró ningún rol');
}
