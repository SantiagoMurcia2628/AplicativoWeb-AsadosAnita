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

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cont-visualizar').style.display = 'flex';
  document.getElementById('cont-agregar').style.display = 'none';
  document.getElementById('cont-eliminar').style.display = 'none';
  document.getElementById('cont-modificar').style.display = 'none';
  obtenerReservas();
});

function mostrarVisualizar() {
  document.getElementById('cont-visualizar').style.display = 'flex';
  document.getElementById('cont-agregar').style.display = 'none';
  document.getElementById('cont-eliminar').style.display = 'none';
  document.getElementById('cont-modificar').style.display = 'none';
  obtenerReservas();
}	
function mostrarAgregar() {
  document.getElementById('cont-visualizar').style.display = 'none';
  document.getElementById('cont-agregar').style.display = 'flex';
  document.getElementById('cont-eliminar').style.display = 'none';
  document.getElementById('cont-modificar').style.display = 'none';
}
function mostrarEliminar() {
  document.getElementById('cont-visualizar').style.display = 'none';
  document.getElementById('cont-agregar').style.display = 'none';
  document.getElementById('cont-eliminar').style.display = 'flex';
  document.getElementById('cont-modificar').style.display = 'none';
}
function mostrarModificar() {
  document.getElementById('cont-visualizar').style.display = 'none';
  document.getElementById('cont-agregar').style.display = 'none';
  document.getElementById('cont-eliminar').style.display = 'none';
  document.getElementById('cont-modificar').style.display = 'flex';
}

// --------------------------------------------------------------------------------------------------------
async function obtenerReservas() {
  try {
    const response = await fetch('http://localhost:3000/api/v1/Reserva');
    const reservas = await response.json();
    actualizarListaReservas(reservas);
  } catch (error) {
    console.error('Error al obtener las reservas:', error);
  }
}

function actualizarListaReservas(reservas) {
  const lista = document.getElementById('lista-reservas');
  lista.innerHTML = ''; // Limpiar la lista existente
  reservas.forEach(reserva => {
    const li = document.createElement('li');
    li.className = 'lista-item';
    li.innerHTML = `
      <p>IDmesa: ${reserva.idmesa} | Cliente: ${reserva.idcliente} | Fecha: ${reserva.fecha} | Hora: ${reserva.hora}</p>
    `;
    lista.appendChild(li);
  });
}

// Llama a la función obtenerReservas cuando se muestre la sección de visualizar
document.getElementById('btn-visualizar').addEventListener('click', obtenerReservas);

// --------------------------------------------------------------------------------------------------------

async function obtenerReservasParaEliminar() {
  try {
    const response = await fetch('http://localhost:3000/api/v1/Reserva');
    const reservas = await response.json();
    actualizarListaEliminarReservas(reservas);
  } catch (error) {
    console.error('Error al obtener las reservas:', error);
  }
}

function actualizarListaEliminarReservas(reservas) {
  const lista = document.getElementById('lista');
  lista.innerHTML = ''; // Limpiar la lista existente
  reservas.forEach(reserva => {
    const li = document.createElement('li');
    li.className = 'lista-item';
    li.innerHTML = `
      <p>IDmesa: ${reserva.idmesa} / Cliente: ${reserva.idcliente} / Fecha: ${reserva.fecha} / Hora: ${reserva.hora}</p>
      <a href="#" onclick="eliminarReserva(${reserva.idreserva})">Eliminar</a>
    `;
    lista.appendChild(li);
  });
}

async function eliminarReserva(idReserva) {
  try {
    const response = await fetch(`http://localhost:3000/api/v1/Reserva/${idReserva}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    if (response.ok) {
      console.log('Reserva eliminada correctamente');
      obtenerReservasParaEliminar(); // Actualizar la lista después de eliminar
    } else {
      console.error('Error al eliminar la reserva');
    }
  } catch (error) {
    console.error('Error al eliminar la reserva:', error);
  }
}

// Llama a la función obtenerReservasParaEliminar cuando se muestre la sección de eliminar
document.getElementById('btn-eliminar').addEventListener('click', obtenerReservasParaEliminar);

document.querySelector('.form').addEventListener('submit', async function(event) {
  event.preventDefault(); // Evitar el envío del formulario por defecto

  const idmesa = document.querySelector('input[placeholder="Mesa"]').value;
  const idcliente = document.querySelector('input[placeholder="ID Cliente"]').value;
  const fecha = document.querySelector('input[placeholder="fecha"]').value;
  const hora = document.querySelector('input[placeholder="hora"]').value;
  const num_comensales = document.querySelector('input[placeholder="numero de comensales"]').value;

  const nuevaReserva = {
    idmesa,
    idcliente,
    fecha,
    hora,
    num_comensales
  };

  try {
    const response = await fetch('http://localhost:3000/api/v1/Reserva', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevaReserva)
    });

    if (response.ok) {
      const result = await response.json();
      console.log('Reserva agregada correctamente:', result);
      // Puedes agregar lógica adicional aquí, como limpiar el formulario o mostrar un mensaje de éxito
    } else {
      console.error('Error al agregar la reserva');
    }
  } catch (error) {
    console.error('Error al agregar la reserva:', error);
  }
});
document.querySelector('.form2').addEventListener('submit', async function(event) {
  event.preventDefault(); // Evitar el envío del formulario por defecto

  const idReserva = document.getElementById('idReserva').value;
  const idmesa = document.getElementById('idMesa').value;
  const idcliente = document.getElementById('idCliente').value;
  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;
  const num_comensales = document.getElementById('numComensales').value;

  console.log('Los datos recolectados son:', idReserva, idmesa, idcliente, fecha, hora, num_comensales);

  // Validar que los campos numéricos no estén vacíos
  if (!idReserva || !idmesa || !idcliente || !num_comensales) {
    console.error('Todos los campos numéricos son obligatorios');
    return;
  }

  const reservaActualizada = {
    idmesa: parseInt(idmesa, 10),
    idcliente: parseInt(idcliente, 10),
    fecha,
    hora,
    num_comensales: parseInt(num_comensales, 10)
  };

  try {
    const response = await fetch(`http://localhost:3000/api/v1/Reserva/${idReserva}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(reservaActualizada)
    });

    if (response.ok) {
      const result = await response.json();
      console.log('Reserva actualizada correctamente:', result);
      // Puedes agregar lógica adicional aquí, como limpiar el formulario o mostrar un mensaje de éxito
    } else {
      console.error('Error al actualizar la reserva');
    }
  } catch (error) {
    console.error('Error al actualizar la reserva:', error);
  }
});