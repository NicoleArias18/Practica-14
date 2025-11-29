// . Juego: "Adivina la Secuencia" 
// Descripción: 
// El programa crea una secuencia secreta de 4 números entre 1 y 9 (pueden repetirse). El 
// jugador tiene 10 intentos para adivinar la secuencia correcta. Después de cada intento, el 
// programa debe dar pistas: 
// • "Número correcto en posición correcta" (representado con  
// • "Número correcto en posición incorrecta" (representado con  
// • "Número no está en la secuencia" (representado con   
// ) 
// ) 
// ) 
// El jugador debe usar estas pistas para deducir la secuencia. Si lo logra antes de los 10 
// intentos, gana y se muestra el tiempo/intentos utilizados. Si no, pierde y se revelan los 
// números secretos. 
// Pistas: 
// • Usa arrays para almacenar la secuencia secreta y los intentos del jugador 
// • Usa ciclos (for) para comparar posición por posición 
// • Usa condicionales para generar las pistas 
// • Usa un ciclo do-while o while para controlar los 10 intentos 
// • Usa funciones para validar entrada y comparar secuencias 
// • Considera usar for...of o forEach para recorrer los números

import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// --------------------------------------------------
// FUNCIONES PRINCIPALES
// --------------------------------------------------

// Genera un número aleatorio entre 1 y 9
function numeroAleatorio() {
  return Math.floor(Math.random() * 9) + 1;
}

// Crea la secuencia secreta de 4 números
function generarSecuencia() {
  let secuencia = [];
  for (let i = 0; i < 4; i++) {
    secuencia.push(numeroAleatorio());
  }
  return secuencia;
}

// Valida que el usuario ingrese 4 números válidos
function validarIntento(input) {
  let arr = input.split("").map(Number);

  if (arr.length !== 4) return null;
  if (arr.some(isNaN)) return null;
  if (arr.some(n => n < 1 || n > 9)) return null;

  return arr;
}

// Compara intento con la secuencia y genera pistas
function comparar(secreto, intento) {
  let pistas = [];

  for (let i = 0; i < 4; i++) {
    if (intento[i] === secreto[i]) {
      pistas.push("🟢"); // correcta posición correcta
    } else if (secreto.includes(intento[i])) {
      pistas.push("🟡"); // correcta posición incorrecta
    } else {
      pistas.push("⚪"); // no esta en la secuencia
    }
  }

  return pistas;
}

// --------------------------------------------------
// INICIO DEL JUEGO
// --------------------------------------------------

console.log("=== ADIVINA LA SECUENCIA ===");
console.log("Adivina la secuencia de 4 números entre 1 y 9.");
console.log("Tienes 10 intentos.\n");

let secreto = generarSecuencia();
let intentos = 0;

// PARA VER LA RESPUESTA mientras pruebas:
// console.log("DEBUG -> Secuencia secreta:", secreto);

function jugar() {
  rl.question(`Intento ${intentos + 1}/10 - Ingresa 4 números (ej: 1734): `, (respuesta) => {
    
    let intento = validarIntento(respuesta);

    if (!intento) {
      console.log("⚪ Entrada inválida. Ingresa EXACTAMENTE 4 números entre 1 y 9.\n");
      return jugar();
    }

    intentos++;

    let pistas = comparar(secreto, intento);
    console.log("Pistas: ", pistas.join(" "));

    if (pistas.every(p => p === "🟢")) {
      console.log("\n🎉 ¡GANASTE! Adivinaste la secuencia en", intentos, "intentos.");
      console.log("La secuencia secreta era:", secreto.join(" "));
      rl.close();
      return;
    }

    if (intentos >= 10) {
      console.log("\n💀 Se acabaron tus intentos.");
      console.log("La secuencia correcta era:", secreto.join(" "));
      rl.close();
      return;
    }

    console.log("");
    jugar(); // Recursivo → pide otro intento
  });
}

// Iniciar
jugar();


