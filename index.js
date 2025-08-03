/*
let mensajeDeBienvenida = 'Bienvenido y bienvenida a nuestro sitio web!';
alert(mensajeDeBienvenida);

let nombre = 'Lua';
let edad  = 25;
let numeroDeVentas = 50;
let saldoDisponible = 1000;

alert('¡Error! Completa todos los campos')

let mensajeDeError = "¡Error! Completa todos los campos"
alert(mensajeDeError);

let user = prompt('Ingrese su nombre de usuario');
let age = prompt('Ingrese su edad');

if (age >= 18){
alert('Podés obetener el registro, man')
}else{
alert('Tenés que ser mayor, amigo')}
*/

/*
alert('Qué dia de la semana es?');
alert('Ingrese el numero según corresponda')
let dia = prompt('1. Lunes, 2. Martes, 3. Miercoles, 4. Jueves, 5. Viernes, 6. Sábado, 7. Domingo')
if(dia == 1){
    alert('Buena semana');
} else if(dia == 2){
    alert('Buena semana');
} else if(dia == 3){
    alert('Buena semana');
} else if(dia == 4){
    alert('Buena semana');
} else if(dia == 5){
    alert('Buena semana');
} else if(dia == 6){
    alert('Buen finde');
} else if(dia == 7){
    alert('Buen finde');
}
*/

/*
let numero = prompt('Ingresa un numero')

if(numero > 0){
    alert('El numero es positivo');
} else if(numero < 0){
    alert('El numero es negativo');
} else if(numero == 0){
    alert(`El numero es ${numero}`);
}
*/

/*
let numero = prompt('Tu puntuacion es:')

if(numero >= 100){
    alert('Felicidades! Ganaste men');
}else{
    alert('Intentalo de nuevo, perri');
} 
*/

/*
let nombre = prompt('Ingresa tu nombre');
alert(`Bienvenido ${nombre}`);
*/

/*
let contador = 1;

while (contador < 4) {
    console.log('Ejecutando la iteración ' + contador);
    contador = contador + 1;
}
*/


/*
let cantidadNumeros = prompt('Ingrese la cantidad de números para el cálculo del promedio:');
let suma = 0;
let contador = cantidadNumeros;

while(contador > 0){
    let numero = parseInt(prompt('Ingrese el numero:'));
    suma += numero;
    contador--;
}

let promedio = suma / cantidadNumeros;

console.log(promedio);
*/

/*
let numeroFinal = parseInt(prompt('Ingrese un número para hacer la cuenta:'));
let contador = 0;

while (contador <= numeroFinal) {
    console.log(contador);
    contador++;
}
*/

/*
let numeroFinal = parseInt(prompt('Ingrese un número para hacer la cuenta:'));
let contador = 0;

while (contador <= numeroFinal) {
    console.log(numeroFinal);
    numeroFinal--;
}
*/

/*
let nombre = "Adrián";
console.log(`Hola ${nombre}`);
alert(`Hola ${nombre}`);
*/

/*
let lenguaje = prompt('Cuál es el lenguaje de programacion que más te gusta?');
console.log(lenguaje);
*/

/*
let valor1 = 2;
let valor2 = 3;
let resultado = valor1 + valor2;
console.log(`La suma de ${valor1} y ${valor2} es igual a ${resultado}`);
*/

/*
let edad = prompt('Ingrese su edad');
if (edad >= 18 ) {
    alert('La persona es mayor de edad');
} else {
    alert('La persona es menor de edad');
}
*/

/*
let numero = prompt('Ingrese un numero');
if (numero == 0) {
    alert('El numero es 0');
} else if (numero > 0) {
    alert('El numero es positivo');
} else {
    alert('El numero es negativo');
}
*/

/*
let contador = 1;
while (contador <= 10) {
    console.log(contador)
    contador++;
}
*/

/*
let nota = prompt('Ingrese la nota del alumno');
if (nota >= 7) {
    alert('Aprobado');
} else {
    alert('Reprobado');
}
*/

/*
let numero = Math.random();
console.log(numero);
*/

/*
let random1 = Math.floor(Math.random() * 10) + 1;
console.log(random1);
*/

/*
let random1 = Math.floor(Math.random() * 1000) + 1;
console.log(random1);
*/



/*
//VARIABLES
let numeroMaximo = 100;
let numeroUsuario = 0; //Para que se cumple el primer while, despues el usuario modifica esta variable
let numeroSecreto = Math.floor(Math.random() * numeroMaximo) + 1; //Nos da un numero random del 1 al numero maximo de la variable
console.log(numeroSecreto); //Mostramos el numero secreto solo en consola
let intentos = 1;
let maximoIntentos = 6;

//ALERTAS DE INFORMACIÓN
alert('Bienvenido al juego');
alert(`Solo tendras ${maximoIntentos} intentos para adivinar un numero entre el 1 y ${numeroMaximo}`);
alert('Si te equivocás, te vamos a dar una pista si el numero es mayor o menor');


while (numeroSecreto != numeroUsuario) { // La primera vez se cumple siempre porque el numero random nunca va a ser cero y el numeroUsuario va a ser cero solo la primera vez
    numeroUsuario = parseInt(prompt(`Elige un numero entre el 1 y ${numeroMaximo}`));

    if (numeroSecreto == numeroUsuario) {
        alert(`Felicidades! El número es: ${numeroSecreto}. Ganaste en ${intentos} ${intentos == 1 ? 'intento' : 'intentos'}`); //Acertamos 
    } else {
        if (numeroSecreto < numeroUsuario) {
        alert(`El número es menor`);
    } else {
        alert(`El número es mayor`);
    }
    intentos++;
}
    if (intentos > maximoIntentos) {
        alert('Llegaste al numero máximo de intentos');
        break;
    }
}
*/

/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Bienvenido al mundo dev';
*/

/*
function saludo() {
    console.log('Hola mundo!');
}
saludo();
*/


/*
function saludar(nombre) {
    console.log(`¡Hola ${nombre}!`);
}

let nombreUsuario = prompt("Cómo te llamás?");
saludar(nombreUsuario);
*/

/*
function duplicar(numero) {
    return numero * 2;
    
}

let numero = parseInt(prompt('Dame un número'));
let doble = duplicar(numero);
console.log(doble);
*/


/*
function promedio(num1, num2, num3) {
    return (num1 + num2 + num3) / 3; 
}

let num1 = parseInt(prompt('Dame la primer nota'));
let num2 = parseInt(prompt('Dame la segunda nota'));
let num3 = parseInt(prompt('Dame la tercera nota'));
let resultado = promedio(num1, num2, num3);
console.log(resultado);
*/


/*
function mayor(num1, num2) {
    if (num1 > num2) {
        return num1;
    } else {
        return num2;
    }
}

let num1 = parseInt(prompt('Dame un número'));
let num2 = parseInt(prompt('Dame un número'));
let resultado = mayor(num1, num2);
alert(`El numero mayor es ${resultado}`);
*/

/*
function multiplicar(numero) {
    return numero * numero;
}

let numero = parseInt(prompt('Dame un número'));
let resultado = multiplicar(numero);
alert(`El resultado es ${resultado}`);
*/


/*
function indiceMasaCorporal(altura, peso){
    let imc = peso / (altura * altura);
    return imc;
}

let altura = 1.70;
let peso = 75;
let imc = indiceMasaCorporal (altura, peso);

alert(`El indice de masa corporal es de ${imc.toFixed(2)}`);
*/

/*
function factorial(numero) {
    if (numero <= 0) {
        alert('El numero no se puede multiplicar');
    } 

        let resultado = 1;
        let i = 1 ;


        while (i <= numero) {
            resultado *= i; 
            i++;
        }
        return resultado;
    
}

console.log(factorial(2));
*/

/*
function conversion(valor) {
    let cotizacion = 4.80;
    let resultado = valor * cotizacion;
    return resultado;
}

let dolares = 10;
let reales = conversion(dolares);

alert(`${dolares} ${dolares == 1 ? 'dolar': 'dolares'} son ${reales} reales`);
*/


/*
function salaRectangular(altura, anchura) {
    let area = (altura * anchura) / 2;
    let perimetro = (altura + anchura) * 2;

    alert(`El area de la sala es de ${area} y el perimetro de ${perimetro}`);
}

salaRectangular(3, 5);
*/


/*
function salaCircular(radio) {
    let area = 3.14 * (radio * radio);
    let perimetro = 2 * 3.14 * radio;

    alert(`El area de la sala es de ${area} y el perimetro de ${perimetro}`);
}

salaCircular(3);
*/


/*
function multiplicar(numero) {
    let i = 1;
    console.log(`Tabla del ${numero}`);

    while (i < 10)  {
        let resultado = numero * i;
        i++;
        console.log(`${numero} x ${i} = ${resultado}`);
    }
}

multiplicar(3);
*/


/*
let lenguajesDeProgramacion = ['JavaScript', 'Python', 'C', 'C++', 'Kotlin'];
lenguajesDeProgramacion.push('Java', 'Ruby', 'GoLang');


function mostrarLenguajes () {
    console.log(lenguajesDeProgramacion);
} 

//mostrarLenguajes();

function mostrarLenguajesInverso () {
    console.log(lenguajesDeProgramacion.reverse());
}

mostrarLenguajesInverso();
*/


/*
function calcularPromedio(numeros) {
    if (numeros.length === 0) {
        return 0; // Evita división por 0
    }

    let suma = numeros.reduce((acumulador, valor) => acumulador + valor, 0);
    let promedio = suma / numeros.length;

    return promedio;
}

let lista = [10, 20, 30, 40];
let resultado = calcularPromedio(lista);
console.log("El promedio es", resultado); // 25
*/

/*
function mostrarMayorYMenor(lista) {
    if (lista.length === 0) {
        console.log("La lista está vacía.");
        return;
    }

    let maximo = Math.max(...lista); //guarda el mas grande en una variable
    let minimo = Math.min(...lista); //guarda el mas chico en una variable

    console.log("Número más grande:", maximo);
    console.log("Número más pequeño:", minimo);
}

let numeros = [15, 3, 88, 42, 7];
mostrarMayorYMenor(numeros);
*/

/*
function sumaLista(numeros) {
    if (numeros.length === 0) {
        return 0; // Evita división por 0
    }

    let suma = numeros.reduce((acumulador, valor) => acumulador + valor, 0); //funcion flecha para sumar todos los numeros del array

    return suma;
}

let lista = [10, 20, 30, 40];
let resultado = sumaLista(lista);
console.log("La suma de los numeros es", resultado);
*/

/*
function buscarElemento(lista, elemento) {
    return lista.indexOf(elemento); //El método .indexOf() se usa para buscar un valor dentro de un array y devolver su posición.
}

let numeros = [10, 20, 30, 40, 50];

console.log(buscarElemento(numeros, 30)); // 2
console.log(buscarElemento(numeros, 100)); // -1
*/

/*
function sumarListas(lista1, lista2) {
    if (lista1.length !== lista2.length) {
        return "Las listas deben tener el mismo tamaño.";
    }

    let resultado = [];

    for (let i = 0; i < lista1.length; i++) { //Recorre desde el indice 0 los 2 arrays
        resultado.push(lista1[i] + lista2[i]); //Suma los elementos de cada indice y lo agrega a la variable resultado 
    }

    return resultado;
}

let a = [1, 2, 3];
let b = [4, 5, 6];

let suma = sumarListas(a, b);
console.log(suma); // [5, 7, 9]
*/

/*
function cuadradoDeLista(lista) {
    let resultado = [];

    for (let i = 0; i < lista.length; i++) {
        resultado.push(lista[i] * lista[i]);//Se multiplica el primer indice por él mismo y lo agrega a la variable resultado
    }

    return resultado;
}

let numeros = [2, 3, 4, 5];
let cuadrados = cuadradoDeLista(numeros);

console.log(cuadrados); // [4, 9, 16, 25]
*/