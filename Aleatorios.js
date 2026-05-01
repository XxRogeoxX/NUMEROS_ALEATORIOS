// a. Declarar e inicializar el arreglo
let aleatorios = [];


// 2. Función que retorna un número aleatorio entre 1 y 100 (incluidos)
function obtenerNumeroAleatorio() {
    let numero = Math.floor(Math.random() * 100) + 1;
    console.log(numero);
    return numero;
}

// 3. Función principal
function generarAleatorios() {
    
    // b. Tomar el número de la caja de texto
    let cantidad = recuperarInt("txtCantidad");

    // Validación: que sea un número entre 5 y 20
    if (cantidad >= 5 && cantidad <= 20) {
        // c. Ciclo for desde 0 hasta el número ingresado (excluido)
        for (let i = 0; i < cantidad; i++) {
            // Imprimir en consola el índice que está iterando
            console.log("Iterando índice: " + i);
            
            // e. Invocar función del paso 2 y guardar en el arreglo
            let valorAleatorio = obtenerNumeroAleatorio();
            aleatorios.push(valorAleatorio);
        }

        // 5. Al salir del for, invocar a mostrarResultados
        mostrarResultados(aleatorios);

    } else {
        alert("Error: Ingrese un número entre 5 y 20.");
    }
}

// 4. Función para mostrar el arreglo en una tabla dinámica
function mostrarResultados(arregloNumeros) {
    let contenidoTabla = "<table>";
    contenidoTabla += "<tr><th>INDICE</th><th>VALOR ALEATORIO</th></tr>";

    // Recorremos el arreglo para armar las filas de la tabla
    for (let i = 0; i < arregloNumeros.length; i++) {
        contenidoTabla += "<tr>";
        contenidoTabla += "<td>" + i + "</td>";
        contenidoTabla += "<td>" + arregloNumeros[i] + "</td>";
        contenidoTabla += "</tr>";
    }

    contenidoTabla += "</table>";

    // Mostramos la tabla en el div correspondiente
    document.getElementById("contenedorTabla").innerHTML = contenidoTabla;
}