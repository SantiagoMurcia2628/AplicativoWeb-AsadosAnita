document.addEventListener('DOMContentLoaded', async function () {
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
  document.getElementById("historial").style.display = "none";
  document.getElementById("infoFinal").style.display = "none";
  document.getElementById("infoPago").style.display = "none";
  document.getElementById("form-comensales").style.display = "flex";
  document.getElementById("form-fecha").style.display = "none";
  document.getElementById("form-hora").style.display = "none";
  document.getElementById("form-mesa").style.display = "none";

  // Manejar los enlaces con id="num"
  const numLinks = document.querySelectorAll('a#num');
  numLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      // Remover la clase 'opaque' de todos los enlaces
      numLinks.forEach(link => link.classList.remove('opaque'));
      // Agregar la clase 'opaque' al enlace clicado
      this.classList.add('opaque');
    });
  });

  // Manejar los enlaces con id="num2"
  const num2Links = document.querySelectorAll('a#num2');
  num2Links.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      // Remover la clase 'opaque' de todos los enlaces
      num2Links.forEach(link => link.classList.remove('opaque'));
      // Agregar la clase 'opaque' al enlace clicado
      this.classList.add('opaque');
    });
  });
});

const daysContainer = document.querySelector(".days"),
  nextBtn = document.querySelector(".next-btn"),
  prevBtn = document.querySelector(".prev-btn"),
  month = document.querySelector(".month"),
  todayBtn = document.querySelector(".today-btn");

const months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciem",
];

const days = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "sab"];

// get current date
const date = new Date();

// get current month
let currentMonth = date.getMonth();

// get current year
let currentYear = date.getFullYear();

// function to render days
function renderCalendar() {
  // get prev month current month and next month days
  date.setDate(1);
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const lastDayIndex = lastDay.getDay();
  const lastDayDate = lastDay.getDate();
  const prevLastDay = new Date(currentYear, currentMonth, 0);
  const prevLastDayDate = prevLastDay.getDate();
  const nextDays = 7 - lastDayIndex - 1;

  // update current year and month in header
  month.innerHTML = `${months[currentMonth]} ${currentYear}`;

  // update days html
  let days = "";

  // prev days html
  for (let x = firstDay.getDay(); x > 0; x--) {
    days += `<a href="#" onclick="guardarFecha(${prevLastDayDate - x + 1})" class="day prev">${prevLastDayDate - x + 1}</a>`;
  }

  // current month days
  for (let i = 1; i <= lastDayDate; i++) {
    // check if its today then add today class
    if (
      i === new Date().getDate() &&
      currentMonth === new Date().getMonth() &&
      currentYear === new Date().getFullYear()
    ) {
      // if date month year matches add today
      days += `<a href="#" onclick="guardarFecha(${i})" class="day today">${i}</a>`;
    } else {
      //else dont add today
      days += `<a href="#" onclick="guardarFecha(${i})" class="day ">${i}</a>`;
    }
  }

  // next MOnth days
  for (let j = 1; j <= nextDays; j++) {
    days += `<a href="#" onclick="guardarFecha(${j})" class="day next">${j}</a>`;
  }

  // run this function with every calendar render
  hideTodayBtn();
  daysContainer.innerHTML = days;
}

renderCalendar();

nextBtn.addEventListener("click", () => {
  // increase current month by one
  currentMonth++;
  if (currentMonth > 11) {
    // if month gets greater that 11 make it 0 and increase year by one
    currentMonth = 0;
    currentYear++;
  }
  // rerender calendar
  renderCalendar();
});

// prev monyh btn
prevBtn.addEventListener("click", () => {
  // increase by one
  currentMonth--;
  // check if let than 0 then make it 11 and deacrease year
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
});

// go to today
todayBtn.addEventListener("click", () => {
  // set month and year to current
  currentMonth = date.getMonth();
  currentYear = date.getFullYear();
  // rerender calendar
  renderCalendar();
});

// lets hide today btn if its already current month and vice versa

function hideTodayBtn() {
  if (
    currentMonth === new Date().getMonth() &&
    currentYear === new Date().getFullYear()
  ) {
    todayBtn.style.display = "none";
  } else {
    todayBtn.style.display = "flex";
  }
}

let numElegido;
let fechaElegida;
let horalegida;
let mesaElegida;

let fecha = document.getElementById('fecha');
let hora = document.getElementById('hora');
let numPersonas = document.getElementById('numPersonas');
let mesa = document.getElementById('mesa');

function guardarNum(i) {
  numElegido = i;
  return numElegido;
}

function guardarFecha(j) {
  fechaElegida = `${currentYear}-${currentMonth + 1}-${j}`;
  return fechaElegida;
}

function guardarHora(k) {
  horalegida = k;
  return horalegida;
}

function guardarMesa(l) {
  mesaElegida = l;
  return mesaElegida;
}

function mostrarFecha() {
  fecha.innerHTML = fechaElegida;
  document.getElementById("form-comensales").style.display = "none";
  document.getElementById("form-fecha").style.display = "flex";
}

function mostrarHora() {
  hora.innerHTML = horalegida;
  document.getElementById("form-fecha").style.display = "none";
  document.getElementById("form-hora").style.display = "flex";
}

// Nuevo
function mostrarMapa() {
  mesa.innerHTML = mesaElegida;
  document.getElementById("form-hora").style.display = "none";
  document.getElementById("form-mesa").style.display = "flex";
}

function mostrarHistorial() {
  document.getElementById("form-mesa").style.display = "none";
  document.getElementById("historial").style.display = "flex";
}

function mostrarInfoPago() {
  document.getElementById("historial").style.display = "none";
  document.getElementById("infoPago").style.display = "flex";
}

function mostrarInfoFinal() {
  document.getElementById("infoPago").style.display = "none";
  document.getElementById("infoFinal").style.display = "flex";
}

function insertarDatosElegidos() {
  fecha.innerHTML = fechaElegida;
  hora.innerHTML = horalegida;
  numPersonas.innerHTML = numElegido;
  mesa.innerHTML = mesaElegida;
}

const formNumPersonas = document.getElementById('form-comensales');
const FormFecha = document.getElementById('form-fecha');
const formHora = document.getElementById('form-hora');
const formMesa = document.getElementById('form-mesa');

formNumPersonas.addEventListener('submit', function (e) {
  e.preventDefault();
  if (numElegido == undefined) {
    alert('Por favor elige un número de personas');
  }else(
    mostrarFecha()
  );
});

FormFecha.addEventListener('submit', function (e) {
  e.preventDefault();
  if (fechaElegida == undefined) {
    alert('Por favor elige una fecha');
  }else(
    mostrarHora()
  );
});

async function getMesasDisponibles() {
  console.log('getMesasDisponibles() llamada'); // Verificar si la función se llama
  try {
    const response = await fetch('http://localhost:3000/api/v1/Mesa/disponibles');
    if (!response.ok) {
      throw new Error('Error al obtener mesas disponibles');
    }
    const mesas = await response.json();
    console.log('Mesas disponibles:', mesas); // Verificar la respuesta de la API

    const mesasContainer = document.getElementById('mesas-container');
    if (!mesasContainer) {
      console.error('Contenedor de mesas no encontrado');
      return;
    }
    mesasContainer.innerHTML = ''; // Limpiar el contenedor antes de agregar las mesas disponibles

    mesas.forEach(mesa => {
      const anchor = document.createElement('a');
      anchor.textContent = `Mesa ${mesa.idmesa}`;
      anchor.href = "#";
      anchor.classList.add('mesa-btn');
      anchor.onclick = () => {
        guardarMesa(mesa.idmesa);
        console.log(`Mesa seleccionada: ${mesa.idmesa}`);
      };
      mesasContainer.appendChild(anchor);
    });
  } catch (error) {
    console.error('Error al obtener mesas disponibles:', error);
  }
}

document.getElementById('form-hora').addEventListener('submit', function (e) {
  e.preventDefault();
  console.log('Evento submit del formulario llamado'); // Verificar si el evento submit se llama
  if (horalegida == undefined) {
    alert('Por favor elige una hora');
  } else {
    mostrarMapa();
    getMesasDisponibles(); // Obtener las mesas disponibles
  }
});

formMesa.addEventListener('submit', function (e) {
  e.preventDefault()
  if (mesaElegida == undefined) {
    alert('Por favor elige una mesa');
  }else(
    mostrarHistorial(), insertarDatosElegidos()
  );
});

async function getClienteInfo() {
  const token = sessionStorage.getItem('authToken');
  if (!token) {
    console.error('No token found');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/v1/cliente/info', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data_id = await response.json();

    if (response.ok) {
      console.log(data_id.message);
      // Aquí puedes usar el idCliente en tu página
      return data_id.message;
    } else {
      console.error('Error al obtener la información del cliente:', data_id.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

getClienteInfo();

async function reservarMesa() {
  const idCliente = await getClienteInfo();

  if (!idCliente) {
    alert('No se pudo obtener la información del cliente');
    return;
  }

  const data = {
    idcliente: idCliente,
    idmesa: mesaElegida,
    fecha: fechaElegida,
    hora: horalegida,
    num_comensales: numElegido
  };

  console.log('Datos a enviar:', data);

  function llamarApi() {
    fetch('http://localhost:3000/api/v1/Reserva', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sessionStorage.getItem('authToken')}`,
      },
    }).then(response => response.json())
      .then(data => {
        console.log('Reserva exitosa:', data);
        alert('Reserva exitosa');
      }).catch(error => {
        console.error('Error:', error);
        alert('Error durante la reserva');
      });
  }

  llamarApi();
}