// Obtenemos el elemento con id "inner" del DOM
const inner = document.getElementById("inner");
// Insertamos contenido HTML: el navegador interpreta la etiqueta <p> como un párrafo
inner.innerHTML = "<p>Hola a todos</p>"


// Obtenemos el elemento con id "text" del DOM
const text = document.getElementById("text");
// Insertamos texto plano: el navegador muestra las etiquetas <p> literalmente sin interpretarlas como HTML
text.innerText = "<p>Adiós a todos</p>"