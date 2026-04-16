//Funcion para cargar todos los objetos del html
document.addEventListener('DOMContentLoaded', function () {
  const menu = document.querySelector('.menu');
  const opennMenuBtn = document.querySelector('.open-menu');
  const closeMenubtn = document.querySelector('.close-menu');

  function tooogleMenu() {
      menu.classList.toggle('menu_opened');
  }

  opennMenuBtn.addEventListener('click', tooogleMenu);
  closeMenubtn.addEventListener('click', tooogleMenu);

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
  mostrarHomeInduccion();
});
let cocinaHome = document.getElementById("ind-cocina").style.display = "none";
let meseroHome = document.getElementById("ind-mesero").style.display = "none";
let adminHome = document.getElementById("ind-admin").style.display = "none";

//Uso funciones para esconder el Home y mostrar las otras inducciones, entrando a los estilos de 
//los div de cada uno y cambiandolos a display "none", que es para que no se vean, o , display
// "Block", que es para que se vean

//Función para mostrar el "Home" de la sección inducción
function mostrarHomeInduccion() {
    let induccionHome = document.getElementById("pagina-induccion").style.display = "block";
    let cocinaHome = document.getElementById("ind-cocina").style.display = "none";
    let meseroHome = document.getElementById("ind-mesero").style.display = "none";
    let adminHome = document.getElementById("ind-admin").style.display = "none";
}

//Función para esconder el "Home" y solo mostrar la induccion de los cocineros
function esconderHomeMostrarCocinero() {
    let induccionHome = document.getElementById("pagina-induccion").style.display = "none";
    let cocinaHome = document.getElementById("ind-cocina").style.display = "block";
}

//Función para esconder el "Home" y solo mostrar la induccion de los meseros
function esconderHomeMostrarMesero() {
    let induccionHome = document.getElementById("pagina-induccion").style.display = "none";
    let meseroHome = document.getElementById("ind-mesero").style.display = "block";
}

//Función para esconder el "Home" y solo mostrar la induccion de los Admin
function esconderHomeMostrarAdmin() {
    let induccionHome = document.getElementById("pagina-induccion").style.display = "none";
    let adminHome = document.getElementById("ind-admin").style.display = "block";
}