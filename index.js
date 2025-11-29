// 1. Juego: "El Duelo de Matemáticas" 
// Descripción: 
// Crea un juego interactivo donde dos jugadores compiten respondiendo operaciones 
// matemáticas. El programa genera operaciones aleatorias (suma, resta, multiplicación, 
// división) con diferentes niveles de dificultad. Cada jugador tiene un turno, responde una 
// pregunta, y gana puntos si es correcta. Después de 5 preguntas cada uno, el programa 
// determina el ganador. Incluye un sistema de rachas (si acierta 3 seguidas, suma puntos 
// bonus). 
// Pistas: 
// • Usa funciones para generar números aleatorios y operaciones 
// • Usa condicionales para validar respuestas correctas e incorrectas 
// • Usa ciclos (do-while o while) para los turnos de cada jugador 
// • Almacena puntos en variables o arrays 
// • Implementa un menú con switch para seleccionar nivel (fácil, medio, difícil) 

import readline from 'readline'
const rl= readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function numeroAleatorio(min, max){
    return Math.floor(Math.random()*(max-min +1))+min
}

function operacionesAleatorias(){
    let operaciones = ["+", "-", "*", "/"]
    let index = numeroAleatorio(0, operaciones.length - 1)
    return operaciones[index]
}

function Facil(){
    return {num1: numeroAleatorio(1, 10), num2: numeroAleatorio(1, 10), operacion: operacionesAleatorias()}
    
}
function Medio(){
    return {num1: numeroAleatorio(20, 30), num2: numeroAleatorio(20, 30), operacion: operacionesAleatorias()}
}

function Dificil(){
    return {num1: numeroAleatorio(50, 60), num2: numeroAleatorio(50, 60), operacion: operacionesAleatorias()}
}



console.log("===DUELO DE MATEMATICAS===")
console.log("Niveles del juego")
console.log("1   Facil")
console.log("2   Medio")
console.log("3   Dificil")

rl.question("Eliga el nivel que quiere jugar: ", (opcion)=>{
    let option = Number(opcion)
    let generarPregunta;

    switch(option){
        case 1:
            console.log("Iniciando modo facil")
             generarPregunta = Facil
        break
        case 2:
            console.log("Iniciar modo medio")
            generarPregunta =Medio
        break
        case 3:
            console.log("Iniciar modo dificil")
            generarPregunta = Dificil
        break
        default:
            console.log("opcion no valida") 
            rl.close()
            return           
    }
 


let Pjugador1 = 0 //PUNTOS JUGADOR 1
let Pjugador2 = 0 //PUNTOS JUGADOR 2
let racha1 =0 //RACHA DE JUGADOR 1
let racha2 =0 //RACHA DE JUGADOR 2
let Pregunta1 =0//PREGUNTAS PARA JUGADOR 1
let Pregunta2 =0// PREGUNTAS PARA JUGADOR 2

let turno = 1

    console.log(`\nComienza el juego!\n`)

    // FUNCIÓN RECURSIVA
    function siguientePregunta() {

        // FIN DEL JUEGO
        if (Pregunta1 === 5 && Pregunta2 === 5) {
            console.log("\n=== RESULTADOS FINALES ===")
            console.log(`Jugador 1: ${Pjugador1} puntos`)
            console.log(`Jugador 2: ${Pjugador2} puntos`)

            if (Pjugador1 > Pjugador2) console.log("¡Gana el Jugador 1!")
            else if (Pjugador2 > Pjugador1) console.log("¡Gana el Jugador 2!")
            else console.log("¡Empate!")

            rl.close()
            return
        }

        // TURNO JUGADOR 1
        if (turno === 1 && Pregunta1 < 5) {

            let p = generarPregunta()
            let correcta;

            if (p.operacion === "/") {
                correcta = Math.floor(p.num1 / p.num2)
            } else {
                correcta = eval(`${p.num1} ${p.operacion} ${p.num2}`)
            }

            rl.question(`Jugador 1 -> ${p.num1} ${p.operacion} ${p.num2} = `, (respuesta)=>{

                let r = Number(respuesta)

                if (r === correcta) {
                    console.log("Correcto :D")
                    Pjugador1++
                    racha1++

                    if (racha1 === 3) {
                        console.log("¡Racha x3! +3 puntos extra!")
                        Pjugador1 += 3
                        racha1 = 0
                    }

                } else {
                    console.log("Incorrecto :(")
                    racha1 = 0
                }

                Pregunta1++
                turno = 2
                siguientePregunta()
            })

        }

        // TURNO JUGADOR 2
        else if (turno === 2 && Pregunta2 < 5) {

            let p = generarPregunta()
            let correcta;

            if (p.operacion === "/") {
                correcta = Math.floor(p.num1 / p.num2)
            } else {
                correcta = eval(`${p.num1} ${p.operacion} ${p.num2}`)
            }

            rl.question(`Jugador 2 -> ${p.num1} ${p.operacion} ${p.num2} = `, (respuesta)=>{

                let r = Number(respuesta)

                if (r === correcta) {
                    console.log("Correcto :D")
                    Pjugador2++
                    racha2++

                    if (racha2 === 3) {
                        console.log("¡Racha x3! +3 puntos extra!")
                        Pjugador2 += 3
                        racha2 = 0
                    }

                } else {
                    console.log("Incorrecto :(")
                    racha2 = 0
                }

                Pregunta2++
                turno = 1
                siguientePregunta()
            })
        }

    }

    // INICIAR EL JUEGO
    siguientePregunta()

})










