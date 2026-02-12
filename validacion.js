//DECLARACIÓN DE LAS VARIABLES

const formulario = document.getElementById("formulario_conspirationfest");

//Campos del formulario
const nombre = document.getElementById("nombre");
const mail = document.getElementById("mail");
const edad = document.getElementById("edad")
const fecha_evento = document.getElementById("fecha_evento")
const motivo = document.getElementById("porque_quieres_participar");

//tipo de entradas
const entradas = document.getElementsByName("entrada")

//Errores
const nombre_error = document.getElementById("error_nombre_apellidos");
const mail_error = document.getElementById("error_mail")
const motivo_error = document.getElementById("error_motivo_porque_participar")
const entrada_error = document.getElementById("error_entrada")
const edad_error = document.getElementById("error_edad")

// subir la informacion para saber si hay errores

formulario.addEventListener("submit", function(event){
    event.preventDefault(); //bloqueo el envio automatico de validaciones para así pasarlo por el Javascript

    let existen_errores = false

    // validaciones

    // VALIDACIÓN NOMBRE; MÍNIMO 5 CARÁCTERES
    if (nombre.value.length < 5){
        nombre_error.textContent = "El nombre necesita tener mínimo 3 carácteres"
        existen_errores = true
    }
    else{
        nombre_error.textContent = ""
    }

    // VALIDACIÓN CORREO; DEBERÁ TENER EL @
    if (!mail.value.includes("@")){
        mail_error.textContent = "Recuerda usar el @. Si no lo usas el coreo no será válido"

    }
    else{
        mail_error.textContent = ""
    }


    // VALIDACIÓN DE LAS ENTRADAS (SABER SI SE HA SELECCIONADO ALGUNA)

    //Ver si se ha escogido alguna de las opciones
    let entrada_seleccionada = false
    for (let i = 0; i < entradas.length; i++){
        if (entradas[i].checked){
            entrada_seleccionada = true;
        }
    }

    if (!entrada_seleccionada){
        entrada_error.textContent = "Si o si selecciona un tipo de entrada"
        existen_errores = true
    }
    else{
        entrada_error.textContent = ""
    }


    // EDAD de la entrada (18 para oyente, 21 para )
    if (edad.value < 18){
        edad_error.textContent = "Necesitas tener 18 años, has de ser mayor de edad"
        existen_errores = true
    }
    // en caso de que sea entrada de orador,que tenga un minimo de 21 años
    else if (entrada_seleccionada) {
        for (let i = 0; i < entradas.length; i++){
            if (entradas[i].checked && entradas[i].value === "orador" && edad.value < 21){
                edad_error.textContent = "Necesitas ser mayor de 21 años para que puedas tener una entrada de orador"
                existen_errores = true
            }
            else {
                if (!existen_errores) edad_error.textContent = ""
            }
        }
    }
    else {
        edad_error.textContent = "";
    }
    

    //VALIDACION MOTIVO
    // MISMA LOGICA QUE NOMBRE, ES DECIR, INGRESAR UN MÍNIMO DE CARÁCTERES, EN ESTE CASO SERÁN 30 EN VEZ DE 5


    if (motivo.value.length < 30) {
        motivo_error.textContent = "El motivo debe tener si o si un mínimo de 30 carácteres"
        existen_errores = true
    }
    else{
        motivo_error = ""
    }

    // SI NO HAY ERRORES
    // ES PARA PODER DECIR QUE TODO ESTÁ CORRECTO, ENTONCES SE PONDRÁ VERDE

    if (!existen_errores){
        const exito = document.createElement("div")
        exito.textContent = "El Formulario se ha entregado bien"
        exito.style.color = "green"
        formulario.appendChild(exito)
        
    }
})