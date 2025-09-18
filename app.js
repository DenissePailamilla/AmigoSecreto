// Array para guardar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
  // Obtiene el campo de entrada de texto por su ID
  let nombreAmigo = document.getElementById('amigo');
  
  // Obtiene la lista donde se mostrarán los nombres
  let listaAmigos = document.getElementById('listaAmigos');
  
  // Valida si el campo de entrada está vacío
  if (nombreAmigo.value.trim() === '') {
    alert('Por favor, ingresa un nombre válido.');
    return; // Detiene la ejecución si el campo está vacío
  }
  
  // Agrega el nombre del amigo al array
  amigos.push(nombreAmigo.value);
  
  // Crea un nuevo elemento de lista (<li>) para el nombre
  let nuevoAmigo = document.createElement('li');
  nuevoAmigo.textContent = nombreAmigo.value;
  
  // Añade el nuevo elemento a la lista en el HTML
  listaAmigos.appendChild(nuevoAmigo);
  
  // Limpia el campo de entrada para el siguiente nombre
  nombreAmigo.value = '';
}

// Función para sortear un amigo de la lista
function sortearAmigo() {
  // Obtiene la lista de resultados donde se mostrará el nombre sorteado
  let resultadoElemento = document.getElementById('resultado');
  
  // Valida que haya al menos un amigo en la lista
  if (amigos.length === 0) {
    alert('Por favor, agrega al menos un amigo para sortear.');
    return;
  }
  
  // Genera un índice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  
  // Selecciona el nombre aleatorio del array
  let amigoSorteado = amigos[indiceAleatorio];
  
  // Limpia el contenido anterior del resultado
  resultadoElemento.innerHTML = '';
  
  // Muestra el nombre del amigo sorteado en la página
  resultadoElemento.innerHTML = `<li>¡El amigo secreto es: <b>${amigoSorteado}</b>!</li>`;
}