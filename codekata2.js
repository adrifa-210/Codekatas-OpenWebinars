// HTML de ejemplo que simula la estructura de una web de viajes
let inputHtml = `<!DOCTYPE html>
<html>
    <head></head>
    <body>
        <p>Web de viajes</p>
        <div class="product">
            <div class="imagen">
                <img src="beach.jpg"/>
            </div>
            <div class="content">
                <p class="title">vacaciones en la playa</p>
                <p class="desc">para dos personas con pension completa</p>
                <p class="price">165&euro; por noche/persona</p>
            </div>
        </div>
    </body>
</html>
`;


// Clase de error personalizada que hereda de Error
class errorNuevo extends Error {

}

// Clase encargada de extraer un dato de un texto HTML mediante una expresión regular
class Extractor {
    // Propiedad privada para almacenar el valor extraído
    #value;
    constructor (html, pattern) {
        this.#value = this.#extract(html, pattern)
    }

    // Getter para acceder al valor extraído desde fuera de la clase
    get value () {
        return this.#value;
    }

    /*

    #extract (html, pattern) {


        try {
            let capture = pattern.exec(html)
            return capture [1]; 
        } catch (e) {
            return "not found";
        }

    }
        */
    // Método privado que ejecuta la expresión regular y devuelve el primer grupo capturado
    #extract (html, pattern) {
        let capture = pattern.exec(html)
        return capture [1];
    }

}

// Clase que representa un producto con su título e imagen
class Product {
    // Propiedades privadas del producto
    #title;
    #image;

    constructor(title, image) {
        this.#title = title;
        this.#image = image;

    }

    // Getter para obtener el título del producto
    get title() {
        return this.#title;
    }

    // Getter para obtener la ruta de la imagen del producto
    get image() {
        return this.#image;
    }
}

// Extraemos la ruta de la imagen y el título del HTML (nota: "titles" no coincide con class="title" del HTML)
let image = new Extractor(inputHtml, new RegExp(/<img src="(.*)"\/>/));
let title = new Extractor(inputHtml, new RegExp(/<p class="titles">(.*)<\/p>/))
// Creamos la instancia del producto con los valores extraídos y la mostramos por consola
product = new Product(title.value, image.value);


console.log(product);