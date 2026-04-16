// Declarar los vectores globalmente
let idMesas = [];
let fechas = [];
let horas = [];
let numComensales = [];

function getListaReservasConfirmadas() {
    // Limpiar los vectores antes de añadir nuevos datos
    idMesas = [];
    fechas = [];
    horas = [];
    numComensales = [];

    const token = localStorage.getItem('authToken');
    if (!token) {
        console.error('No token found');
        return;
    }

    fetch('http://localhost:3000/api/v1/Reserva/reservasConfirmadas', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.json())
        .then(data => {
            // Llenar los vectores con los datos de cada reserva
            data.forEach(reserva => {
                idMesas.push(reserva.idMesa);
                fechas.push(reserva.fecha);
                horas.push(reserva.hora);
                numComensales.push(reserva.num_comensales);
            });

            console.log('IDs de Mesa:', idMesas);
            console.log('Fechas:', fechas);
            console.log('Horas:', horas);
            console.log('Número de comensales:', numComensales);

            return {
                idMesas,
                fechas,
                horas,
                numComensales
            };
        })
        .catch(error => {
            console.error('Error al obtener las reservas confirmadas:', error);
        });
}

function pintarReservas() {
    document.getElementById('historial').style.display = 'none';
    // Ocultar formulario de hora y mostrar mesas
    document.querySelector('.mesas-container').style.display = 'block';
    document.getElementById('form-hora').style.display = 'none';

    // Actualizar estado de las mesas
    getListaReservasConfirmadas().then(() => {
        const mesaButtons = document.querySelectorAll('.mesa-btn');
        mesaButtons.forEach(button => {
            const buttonNumber = parseInt(button.textContent);
            if (idMesas.includes(buttonNumber)) {
                button.style.backgroundColor = 'red';
                button.style.pointerEvents = 'none';
            } else {
                button.style.backgroundColor = '';
                button.style.pointerEvents = 'auto';
            }
        });
    });
}

function ocultarMapa() {
    // Ocultar mesas y mostrar historial
    document.querySelector('.mesas-container').style.display = 'none';
    document.getElementById('historial').style.display = 'block';
}
