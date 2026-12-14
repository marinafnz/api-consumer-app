# API Consumer App

Aplicación web sencilla hecha con HTML, CSS y JavaScript para consultar datos de una API externa (**JSONPlaceholder**) eligiendo entre **Fetch** o **Axios**, con búsqueda, estados de carga/error y paginación.

**Demo en vivo:** [https://marinafnz.github.io/api-consumer-app/](https://marinafnz.github.io/api-consumer-app/)

## ¿Qué hace?
* Permite elegir si pedir los datos con **Fetch** o con **Axios**.
* Busca posts filtrando por texto (`q`) y pagina resultados (`_page` y `_limit`).
* Muestra un aviso mientras carga, un mensaje si hay error o si no aparecen resultados, y pinta cada post como una tarjeta.
* Genera botones de paginación y desactiva el de la página actual para saber dónde estás.

## Estructura del proyecto
* `index.html`: estructura de la página, selector, buscador, botón, zonas de carga/error, tarjetas y paginación .
* `styles.css`: estilos generales, rejilla adaptable (`CSS Grid`) para las tarjetas y diseño de controles y botones.
* `main.js`: lógica de peticiones con Fetch y Axios, manejo de errores/carga, renderizado de tarjetas y paginación.

## Cómo instalar y probar en tu PC
1. Clona el repositorio o descarga el código en una carpeta:
   ```bash
   git clone [https://github.com/marinafnz/api-consumer-app.git](https://github.com/marinafnz/api-consumer-app.git)
   ```
2. Entra en la carpeta del proyecto:
   ```bash
   cd api-consumer-app
   ```
3. Abre `index.html` en tu navegador .

4. Estructura del proyecto

```text
4.1_api-consumer-app/
├── favicon/
├── node_modules/
├── .gitignore
├── index.html
├── main.js
├── package-lock.json
├── package.json
├── README.md
└── styles.css
```
