function cambiarTexto(){
    let parrafo= document.getElementById("Parrafo")
    parrafo.textContent = "Modificado desde el dom"
}
let nuevo = document.createElement("div");
nuevo.textContent = "Hola Mundo";
document.body.appendChild(nuevo);