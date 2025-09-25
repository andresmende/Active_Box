const nav = document.querySelector("#nav");
const Hamburguesa = document.querySelector("#Hamburguesa");
const cerrar = document.querySelector("#cerrar");

Hamburguesa.addEventListener("click" , () =>{
    nav.classList.add("visible");
})

cerrar.addEventListener("click" , () => {
    nav.classList.remove("visible");
})