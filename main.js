const API_URL = 'https://jsonplaceholder.typicode.com/posts';
let currentPage = 1;
const itemsPerPage = 10; // ¿Cuántos ítems por página quieres mostrar
const searchInput = document.getElementById("inp");
const errorElement = document.getElementById("errorR");
const apiSelector = document.getElementById("apiR");
const loadingElement = document.getElementById("loading");
const fetchButton = document.getElementById("btn");
hideLoading()

fetchButton.addEventListener("click", (event) => {
    event.preventDefault()
    fetchData()
})


function showLoading() {
    loadingElement.hidden = false
}

function hideLoading() {
    loadingElement.hidden = true
}

function showError (message) {
    errorElement.textContent = message
    errorElement.hidden = false
}

function hideError() {
    errorElement.hidden = true
}

// Función principal para obtener datos (a implementar) 
async function fetchData() {
    const searchTerm = searchInput.value.trim()
    const useAxios = apiSelector.value === "axios" /* ... (Comprueba si apiSelector.value es 'axios') */;
    
   showLoading() ;
     hideError() ;
     // ... (Limpieza resultados anteriores y paginación anterior)

    try {
        if ( useAxios ) {
            await fetchDataWithAxios(searchTerm)
            // ... (Llama la función para obtener datos con Axios)

        } else {
           await fetchDataWithFetch(searchTerm)
           // ... (Llama la función para obtener datos con Fetch)
        }
    } catch (error) {
        showError(`ERROR al procesar: ${error.message}`)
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
const totalPages = Math.ceil(totalItems / itemsPerPage);

    // ... (Implementa la lógica para crear los botones de paginación)
}

// Función para obtener datos con Fetch (a implementar) 
async function fetchDataWithFetch( searchTerm ) {
    const params = new URLSearchParams({
        _page: currentPage ,
        _limit: itemsPerPage,
        ...(searchTerm && { q: searchTerm})
    })

    const response = await fetch(`${API_URL}?${params}`)

    if(!response.ok){
        throw new Error(`Error HTTP: ${response.status}`)
    }
    const totalItems = Number(response.headers.get("x-total-count")) || data.length;
    const data = await response.json()
    console.log(data);  
    console.log(totalItems);    
    return {data , totalItems}   
}

// Función para obtener datos con Axios (a implementar)
                                                                                    
async function fetchDataWithAxios ( searchTerm ) {

    const response = await axios.get(API_URL)
    const data = response.data


    console.log("Respuesta completa:", response);
    console.log("Datos recibidos:", data);
    console.log("Total en cabecera:", response.headers["x-total-count"]);

    return data
    // ... (Implementa la petición con Axios)
}


