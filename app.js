const contenedorJugadores = document.getElementById("jugadores");
const btnAgregarJugador = document.getElementById("btnAgregarJugador");
const btnIniciar = document.getElementById("btnIniciar");
const btnCapturarRonda = document.getElementById("btnCapturarRonda");
const btnFinalizar =
    document.getElementById("btnFinalizar");

// VARIABLES GLOBALES
let cantidadJugadores = 2;
let jugadores = [];
let rondaActual = 1;
let datosRondas = [];
let fichas = [];

btnAgregarJugador.addEventListener("click", () => {

    if (cantidadJugadores >= 10) {
        alert("Máximo 10 jugadores");
        return;
    }

    cantidadJugadores++;

    const nuevoJugador = document.createElement("input");

    nuevoJugador.type = "text";
    nuevoJugador.placeholder = `Jugador ${cantidadJugadores}`;

    contenedorJugadores.appendChild(nuevoJugador);

});

btnIniciar.addEventListener("click", () => {

    const inputsJugadores =
        document.querySelectorAll("#jugadores input");

    jugadores = [];

    inputsJugadores.forEach(input => {

        const nombre = input.value.trim();

        if (nombre !== "") {
            jugadores.push(nombre);
        }

    });

    if (jugadores.length < 2) {
        alert("Ingresa al menos 2 jugadores");
        return;
    }

    const fichasIniciales =
        Number(document.getElementById("fichasIniciales").value);

    fichas = [];

    for (let i = 0; i < jugadores.length; i++) {
        fichas.push(fichasIniciales);
    }

    document.getElementById("configuracion").style.display = "none";

    document.getElementById("partida").style.display = "block";

    document.getElementById("infoPartida").textContent =
        `Siguiente ronda: ${rondaActual} de 7`;

    generarTabla(jugadores);

});

btnCapturarRonda.addEventListener("click", () => {

    if (rondaActual > 7) {
        alert("Ya se capturaron las 7 rondas");
        return;
    }

    let puntosRonda = [];

    for (let i = 0; i < jugadores.length; i++) {

        const puntos = prompt(
            `Ronda ${rondaActual}\n\nPuntos de ${jugadores[i]}:`
        );

        puntosRonda.push(Number(puntos));

    }

    datosRondas.push(puntosRonda);

    llenarRondaEnTabla(rondaActual, puntosRonda);

    actualizarTotales();

    actualizarFichas(rondaActual, puntosRonda);

    rondaActual++;

    if (rondaActual <= 7) {
        document.getElementById("infoPartida").textContent =
            `Siguiente ronda: ${rondaActual} de 7`;
    } else {
        document.getElementById("infoPartida").textContent =
            "Todas las rondas capturadas";
    }

});

function generarTabla(jugadores) {

    let html = `
        <table border="1" id="tablaPuntos">
            <tr>
                <th>Ronda</th>
    `;

    jugadores.forEach(jugador => {
        html += `<th>${jugador}</th>`;
    });

    html += `</tr>`;

    for (let ronda = 1; ronda <= 7; ronda++) {

        html += `
            <tr>
                <td>${ronda}</td>
        `;

        jugadores.forEach(() => {
            html += `<td></td>`;
        });

        html += `</tr>`;
    }

    html += `
        <tr>
            <td><b>Total</b></td>
    `;

    jugadores.forEach(() => {
        html += `<td>0</td>`;
    });

    html += `
        </tr>
        <tr>
            <td><b>Fichas</b></td>
    `;

    jugadores.forEach(() => {
        html += `<td>25</td>`;
    });

    html += `
        </tr>
    </table>
    `;

    document.getElementById("tablaContainer").innerHTML = html;

}

function llenarRondaEnTabla(numeroRonda, puntosRonda) {

    const tabla = document.getElementById("tablaPuntos");

    const fila = tabla.rows[numeroRonda];

    for (let i = 0; i < puntosRonda.length; i++) {

        if (puntosRonda[i] === 0) {
            fila.cells[i + 1].innerHTML = "⭐";
        } else {
            fila.cells[i + 1].innerHTML = puntosRonda[i];
        }

    }

}

function actualizarTotales() {

    const tabla = document.getElementById("tablaPuntos");

    const filaTotales = tabla.rows[8];

    for (let jugador = 0; jugador < jugadores.length; jugador++) {

        let total = 0;

        for (let ronda = 0; ronda < datosRondas.length; ronda++) {

            total += datosRondas[ronda][jugador];

        }

        filaTotales.cells[jugador + 1].innerHTML = total;

    }

}

function actualizarFichas(numeroRonda, puntosRonda) {

    let ganador = -1;

    for (let i = 0; i < puntosRonda.length; i++) {

        if (puntosRonda[i] === 0) {
            ganador = i;
            break;
        }

    }

    if (ganador === -1) return;

    const valorRonda = numeroRonda;

    for (let i = 0; i < fichas.length; i++) {

        if (i === ganador) continue;

        fichas[i] -= valorRonda;

        fichas[ganador] += valorRonda;

    }

    actualizarFilaFichas();

}

function actualizarFilaFichas() {

    const tabla = document.getElementById("tablaPuntos");

    const filaFichas = tabla.rows[9];

    for (let i = 0; i < fichas.length; i++) {

        filaFichas.cells[i + 1].innerHTML = fichas[i];

    }

}

btnFinalizar.addEventListener("click", () => {

    mostrarResultados();

});

function mostrarResultados() {

    const resultados =
        document.getElementById("resultados");

    let ganador = 0;

    let menorPuntaje =
        calcularTotalJugador(0);

    for (let i = 1; i < jugadores.length; i++) {

        const total =
            calcularTotalJugador(i);

        if (total < menorPuntaje) {

            menorPuntaje = total;
            ganador = i;

        }

    }

    let html = "";

    html += `
        <hr>
        <h2>🏆 Ganador</h2>
        <p>
            ${jugadores[ganador]}
            (${menorPuntaje} puntos)
        </p>
    `;

    html += `
        <h3>Ajuste de fichas</h3>
    `;

    for (let i = 0; i < jugadores.length; i++) {

        const diferencia =
            fichas[i] - 25;

        if (diferencia > 0) {

            html += `
                <p>
                    ${jugadores[i]} +${diferencia}
                </p>
            `;

        } else {

            html += `
                <p>
                    ${jugadores[i]} ${diferencia}
                </p>
            `;

        }

    }

    html += `
        <h3>Pago por puntos</h3>
    `;

    for (let i = 0; i < jugadores.length; i++) {

        if (i === ganador) continue;

        const total =
            calcularTotalJugador(i);

        const pago =
            Math.round(
                (total / jugadores.length) / 10
            );

        html += `
            <p>
                ${jugadores[i]}
                → $${pago}
            </p>
        `;

    }

    resultados.innerHTML = html;

}

function calcularTotalJugador(indiceJugador) {

    let total = 0;

    for (let ronda = 0;
         ronda < datosRondas.length;
         ronda++) {

        total +=
            datosRondas[ronda][indiceJugador];

    }

    return total;

}

