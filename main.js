const API_URL = 'https://jsonplaceholder.typicode.com/posts';
let currentPage = 1;
const itemsPerPage = 10; // ¿Cuántos ítems por página quieres mostrar
const searchInput = document.getElementById("inp");
const errorElement = document.getElementById("errorR");
const apiSelector = document.getElementById("apiR");
const loadingElement = document.getElementById("loading");
const fetchButton = document.getElementById("btn");


// Event Listener para el botón "Obtener Datos"
// ... (Añade el evento listener al fetchButton para llamar fetchData)

// Función para mostrar el indicador de carga 
function showLoading() {
     // ... (Elimina la clase 'hidden' de loadingElement)
}

// Función para ocultar el indicador de carga 
function hideLoading() {
    // ... (Añade la clase 'hidden' a loadingElement)
}

// Función para mostrar mensajes de error 
function showError (message) {
    // ... (Actualiza el texto de errorElement y elimina la clase 'hidden')
}

// Función para ocultar mensajes de error 
function hideError() {
     // ... (Añade la clase 'hidden' a errorElement)
}

// Función principal para obtener datos (a implementar) 
async function fetchData() {
    const searchTerm = /* ... (Obtiene el valor de searchInput) */;
    const useAxios = /* ... (Comprueba si apiSelector.value es 'axios') */;
    
   showLoading() ;
     hideError() ;
     // ... (Limpieza resultados anteriores y paginación anterior)

    try {
        if ( useAxios ) {
            // ... (Llama la función para obtener datos con Axios)
        } else {
           // ... (Llama la función para obtener datos con Fetch)
        }
    } catch (error) {
       // ... (Gestiona errores inesperados si escapan de las funciones específicas de Fetch/Axios)
    } finally {
        hideLoading() ;
    }
}

// Función para la visualización de los resultados y la paginación (a implementar) 
function displayResults (items, totalItems) {
     // ... (Implementa la lógica para mostrar cada "ítem" como una tarjeta y para llamar setupPagination)
}

function setupPagination (totalItems) {
    // ... (Implementa la lógica para crear los botones de paginación)
}

// Función para obtener datos con Fetch (a implementar) 
async function fetchDataWithFetch ( searchTerm ) {
    // ... (Implementa la petición con Fetch API)
}

// Función para obtener datos con Axios (a implementar)
                                                                                    
async function fetchDataWithAxios ( searchTerm ) {
    // ... (Implementa la petición con Axios)
}