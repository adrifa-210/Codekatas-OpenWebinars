// Capturamos el evento click en el elemento con clase "request" para pedir una actividad
document.querySelector(".request").addEventListener("click", event => {
    requestActivity();
    
});

// Realiza una petición GET a la API de BoredAPI mediante XMLHttpRequest
function requestActivity() {
    const url = "https://www.boredapi.com/api/activity/";
    const http = new XMLHttpRequest();
 
 
 
 // Configuramos la petición HTTP GET hacia la URL indicada
 http.open("GET", url);

    // Escuchamos los cambios de estado de la petición; cuando finaliza (4) con éxito (200), pintamos la respuesta
    http.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            insertOutputResponse(this.response);
        }
    }

    // Enviamos la petición al servidor
    http.send();
}

// Parsea la respuesta JSON de la API e inserta los datos en el DOM
function insertOutputResponse(response) {
    let decodedResponse = JSON.parse(response);
    let container = document.querySelector(".activity");

    // Limpiamos el contenido previo del contenedor antes de insertar la nueva actividad
    container.innerHTML = "";

    // Creamos y añadimos el título de la actividad
    let activity = document.createElement("h4");
    activity.append(decodedResponse.activity);
    container.append(activity);

    // Creamos y añadimos el enlace relacionado (se abre en una nueva pestaña)
    let link = document.createElement("a");
    link.href = decodedResponse.link;
    link.text = decodedResponse.link;
    link.target = "_blank";
    container.append(link);

    // Creamos y añadimos el tipo de actividad
    let type = document.createElement("p");
    type.append(decodedResponse.type);
    container.append(type);
}