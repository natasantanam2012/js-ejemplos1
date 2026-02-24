//let: Define variables con alcance de bloque y valor reasignable.
//const: Define constantes de solo lectura con alcance de bloque.
//var: Ya no se usa.



//let le dice al interprete que esto es una variable
let nombre = "Nataly"

let saludo = "hola"

//esto es una variable constante no cambia
const pi = 3.141516


//este console.log manda al navegador lo que le pasemos
console.log(nombre)


//tipos de datos
//esto es texto
let texto = "esto es un string";

//tipo de dato number
let numero = 1237891378019;


//tipo de dato booleano
//representa si es verdadero o falso
let verdadero = true;
let falso = false;

let esMayor = true;

//cocatenacion

let nombre1 = "Nataly";
let nombre2 = "Ivette";
let edad = 37;

console.log("hola me llamo " + nombre1 + " " + " " + nombre2 + " " + "y tengo" + " " + edad + " " + "anios");


//operadores matematicos
let a = 1
let b = 2

//suma
console.log(a + b);
//resta
console.log(a - b);
//multiplicacion
console.log(a * b);
//division
console.log(a / b);
//modulo
console.log(a % b);

  
//operadores de comparacion

console.log(5 < 3) // simbolo de menor que <
console.log(3 > 5) // simbolo de mayor que >
console.log(5 == 5) // simbolo de igualdad ==


//condicionales

let nota = 7;
//condicion
if (nota >= 4) {
    console.log("aprobado")
} else {
    console.log("repitio!! F "); 
}
    
//funciones

function saludar(nombre) {
    console.log("hola "+ nombre)
}

saludar("Nataly")
saludar("Catalina")
saludar("Robert")
saludar("Jeraldine")
saludar("Miguel")
saludar("Oriana")

function Mayor(edad) {
    if (edad >= 18){
        console.log("puede ver el contenido")
    } else {
        console.log("menor de edad no puede ver el contenido!!")
    }
}

Mayor(23);



function minusAmayus(texto){
    console.log(texto.toUpperCase())
}

minusAmayus("hola")



let pepito = document.getElementById("pepito");



pepito.addEventListener("mouseover", function(){
    pepito.style.color = "green"
});


let boton = document.getElementById("boton");
let botonsubiendo = document.getElementById("botonsubiendo");


boton.addEventListener("click", function(){
    document.getElementById("seccion2").scrollIntoView({
        behavior: "smooth"
    })
})
botonsubiendo.addEventListener("click", function(){
    document.getElementById("seccion1").scrollIntoView({
        behavior: "smooth"
    })
})
