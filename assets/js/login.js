document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('container');
  const registerBtn = document.getElementById('register');
  const loginBtn = document.getElementById('login');
  const logoutBtn = document.getElementById('logoutBtn'); // Botón de cierre de sesión
  
  registerBtn.addEventListener('click', () => {
    container.classList.add("active");
  });
  
  loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
  });
  
  const formRegister = document.getElementById('Formulario_register');
  const formSesion = document.getElementById('Formulario_iniciosesion');
  
  let nombre = document.getElementById('nombre');
  let correo1 = document.getElementById('correo');
  let fecha = document.getElementById('fecha');
  let contraseña = document.getElementById('contraseña');

  let correo = document.getElementById('SesionEmail');
  let password = document.getElementById('SesionPassword');
  
  formRegister.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let data = {
      nombre: nombre.value,
      correo: correo1.value,
      fecha_nacimiento: fecha.value,
      contraseña: contraseña.value
    };
    console.log(data);

    if (!nombre.value || !correo1.value || !fecha.value || !contraseña.value) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    fetch('http://localhost:3000/api/v1/Cliente', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json"
      },
    }).then(response => response.json())
      .then(data => {
        console.log('Registro exitoso:', data);
        alert('Registro exitoso');
      })
      .catch(error => {
        console.error('Error:', error);
        alert('Error durante el registro');
      });
  });

  formSesion.addEventListener('submit', async function(event) {
    event.preventDefault();

    if (!correo.value || !password.value) {
      alert('Por favor, complete todos los campos');
      return;
    }
  
    if (correo.value === 'admin@anita.com' && password.value === '2628') {
      sessionStorage.setItem('authRole', 'admin');
      alert('Inicio de sesión como administrador exitoso');
      window.location.href = 'home.html';
      return;
    }
  
    if (correo.value === 'empleado@anita.com' && password.value === '2628') {
      sessionStorage.setItem('authRole', 'empleado');
      alert('Inicio de sesión como empleado exitoso');
      window.location.href = 'home.html';
      return;
    }

    const userData = {
      correo: correo.value,
      password: password.value
    };

    console.log('Datos de inicio de sesión:', userData);
    try {
      const response = await fetch('http://localhost:3000/api/v1/autenticacion/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('authToken', data.token);
        alert('Inicio de sesión exitoso');
        window.location.href = 'home.html';
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error durante el inicio de sesión');
    }
  });

  // Función para obtener la información del cliente
  async function getClienteInfo() {
    const token = sessionStorage.getItem('authToken');
    if (!token) {
      console.error('No token found');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/v1/Cliente/info', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Información del cliente:', data);
        // Aquí puedes mostrar la información del cliente en tu página
      } else {
        console.error('Error al obtener la información del cliente:', data.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  }

  // Puede llamar a la función para obtener la información del cliente cuando sea necesario
  // Por ejemplo, puede llamarla cuando se cargue la página principal
  // getClienteInfo();
  
  // Manejador de eventos para el botón de cierre de sesión
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('authToken');
      sessionStorage.removeItem('authRole');
      console.log('Sesión cerrada');
      window.location.href = 'login.html'; // Redirigir al usuario a la página de inicio de sesión
    });
  }
});