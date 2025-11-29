// 3. Juego: "Carrera de Números" 
// Descripción: 
// Un juego donde el jugador debe alcanzar un número objetivo partiendo desde 0. El jugador 
// elige una estrategia al inicio: puede sumar valores aleatorios, números pares solamente, 
// números primos, o una combinación. En cada ronda, se genera un número aleatorio según 
// la estrategia elegida, el jugador decide si aceptarlo o rechazarlo (rechazar 3 veces = 
// pierde). Debe llegar exactamente al número objetivo sin pasarse. Si se pasa, pierde. El 
// programa registra el número mínimo de rondas necesarias para ganar y desafía al jugador a 
// mejorar su récord. 
// Pistas:
// Usa funciones para generar números según la estrategia elegida 
// • Usa condicionales para validar si llegó al objetivo, se pasó, o puede continuar 
// • Usa ciclos (for, while) para controlar las rondas y los rechazos disponibles 
// • Usa arrays para almacenar el histórico de números aceptados 
// • Implementa un menú con switch para elegir estrategia 
// • Usa do-while para preguntar si desea jugar nuevamente y batir el récord

import readline from "readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



let record = Infinity; // récord = menor cantidad de rondas necesarias

// ------- FUNCIONES DE ESTRATEGIAS -------
function generarRandom() {
    return Math.floor(Math.random() * 20) + 1; // 1–20
}

function generarPar() {
    let n;
    do {
        n = Math.floor(Math.random() * 20) + 1;
    } while (n % 2 !== 0);
    return n;
}

function generarPrimo() {
    let n;
    do {
        n = Math.floor(Math.random() * 20) + 1;
    } while (!esPrimo(n));
    return n;
}

function generarCombinado() {
    let opciones = [generarRandom, generarPar, generarPrimo];
    let f = opciones[Math.floor(Math.random() * opciones.length)];
    return f();
}

function esPrimo(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// ------- SELECCIÓN ESTRATEGIA -------
function generarNumero(estrategia) {
    switch (estrategia) {
        case "1": return generarRandom();
        case "2": return generarPar();
        case "3": return generarPrimo();
        case "4": return generarCombinado();
        default:  return generarRandom();
    }
}

// -------------- JUEGO -----------------
function jugar() {
    console.log("\n=== CARRERA DE NÚMEROS ===");
    console.log("Elige estrategia:");
    console.log("1) Aleatorio");
    console.log("2) Solo pares");
    console.log("3) Solo primos");
    console.log("4) Combinado");

    rl.question("Opción: ", (estrategia) => {

        let objetivo = 50;     // número meta
        let suma = 0;
        let rondas = 0;
        let rechazos = 3;
        let historial = [];

        console.log(`\n🎯 Objetivo: llegar exactamente a ${objetivo}.\n`);

        function turno() {
            if (rechazos === 0) {
                console.log("\n❌ No te quedan rechazos. Perdiste.");
                return finPartida();
            }

            let numero = generarNumero(estrategia);
            rondas++;

            console.log(`\n🎲 Ronda ${rondas}`);
            console.log(`Número generado: ${numero}`);
            console.log(`Total actual: ${suma}`);

            rl.question("¿Aceptar (a) o rechazar (r)? ", (opc) => {

                if (opc === "a") {
                    suma += numero;
                    historial.push(numero);

                    if (suma === objetivo) {
                        console.log("\n🎉 ¡GANASTE! Llegaste exactamente al objetivo.");
                        return finPartida();
                    }

                    if (suma > objetivo) {
                        console.log("\n❌ Te pasaste. Perdiste.");
                        return finPartida();
                    }

                } else if (opc === "r") {
                    rechazos--;
                    console.log(`🔁 Rechazo usado. Te quedan: ${rechazos}`);
                } else {
                    console.log("Opción inválida, cuenta como rechazo.");
                    rechazos--;
                }

                turno(); // siguiente ronda
            });
        }

        turno(); // iniciar

        // -------- FIN DE PARTIDA --------
        function finPartida() {
            console.log("\n📘 Historial:", historial.join(", "));
            console.log(`Rondas utilizadas: ${rondas}`);

            if (rondas < record) {
                record = rondas;
                console.log("🏆 ¡Nuevo récord!");
            } else {
                console.log(`Récord actual: ${record}`);
            }

            rl.question("\n¿Jugar de nuevo? (s/n): ", (resp) => {
                if (resp.toLowerCase() === "s") jugar();
                else {
                    console.log("👋 ¡Gracias por jugar!");
                    rl.close();
                }
            });
        }
    });
}

jugar();
