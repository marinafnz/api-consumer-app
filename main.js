
const API_URL = 'https://jsonplaceholder.typicode.com/posts';
const itemsPerPage = 10; 
const searchInput = document.getElementById("inp");
const errorElement = document.getElementById("errorR");
const apiResponse = document.getElementById("apiR");
const loadingElement = document.getElementById("loading");
const select = document.getElementById("select-api")
const form = document.getElementById("apiForm")
const paginationContainer = document.querySelector(".paginationContainer")
let currentPage = 1;

hideLoading()
hideError()

form.addEventListener("submit", (event) => {
    event.preventDefault()
    currentPage = 1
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

async function fetchData() {
    const searchTerm = searchInput.value.trim()
    const useAxios = select.value === "axios"
    apiResponse.textContent = "";
    hideError();
    showLoading() ;

    try {
        let result;
        if ( useAxios ) {
           result = await fetchDataWithAxios(searchTerm)
        } else {
           result = await fetchDataWithFetch(searchTerm)
        }
        displayResults(result.data, result.totalItems)
    } catch (error) {
        showError(`ERROR al procesar: ${error.message}`)
    } finally {
        hideLoading() ;
    }
}

function displayResults (items, totalItems) {
    apiResponse.textContent = "";
    hideError();
    if (!items || items.length === 0){
        const parrafo = document.createElement("p");
        parrafo.textContent = "No hay resultados.";
        apiResponse.appendChild(parrafo);
        setupPagination(0);
        return
    }
    for (let i = 0 ; i < items.length; i++){
        const item = items[i];
        
        const card = document.createElement("div");
        card.classList.add("card");
        const title = document.createElement("h3");
        title.textContent = item.title;
        const id = document.createElement("span");
        id.textContent = `#${item.id}`;
        const body = document.createElement("p");
        body.textContent = item.body

        card.appendChild(id);
        card.appendChild(title);
        card.appendChild(body);
        apiResponse.appendChild(card);
    }
    setupPagination(totalItems)
}

function setupPagination (totalItems) {
    paginationContainer.textContent = "";
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) {
        return
    }
    for (let i = 1; i <= totalPages; i++){
        const button = document.createElement("button");
        button.textContent = i;
        button.disabled = i === currentPage;

        button.addEventListener("click", () => {
            currentPage = i
            fetchData()
        })
        paginationContainer.appendChild(button)
    }
    return totalPages
}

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
    const data = await response.json()
    const totalItems =  response.headers.get("x-total-count") || data.length;
    console.log(data);  
    console.log(totalItems);    
    return {data , totalItems}   
}
                                                                           
async function fetchDataWithAxios ( searchTerm ) {
try {
    const response = await axios.get(API_URL, {
      params: {
        _page: currentPage,
        _limit: itemsPerPage,
        ...(searchTerm && { q: searchTerm }),
      },
    });

    const data = response.data;
    const totalItems = response.headers["x-total-count"] || data.length;

    console.log("Respuesta completa:", response);
    console.log("Datos recibidos:", data);
    console.log("Total en cabecera:", response.headers["x-total-count"]);

    return { data, totalItems };

  } catch (error) {
    const message = error.response?.statusText || error.message;
    console.error("Error en Axios:", message);
    throw new Error(message);
  }
}



