//Bienvenida a Javascript básico, para comentar una linea de código puedes usar las dos barras // y para comentar un bloque de varias líneas puedes usar barra y asterisco para abrir /*  asterisco y barra para cerrar */

//En el archivo index.html que tienes abierto en el navegador (preferiblemente chrome o firefox) vamos a trabajar con la consola, abre tu inspector y en la pestaña de consola, mira si puedes ver el mensaje escrito abajo.

console.log('Hola soy tu consola y juntas vamos a aprender Javascript')

//Si has encontrado el mensaje puedes continuar con los ejercicios

//Ejercicio 1: Imprime en la consola "Bienvenida al bootcamp Femcoders de Factoría F5" y mira en tu navegador si sale el resultado.

//Escribe tu código aquí
console.log("Bienvenida al bootcamp Femcoders de Factoría F5");




//VARIABLES Y TIPOS DE DATOS
//Ejercicio 2: Crea una variable por los siguientes tipos de dato: string, number, boolean, null, undefined, object, array e imprímelos en la consola.

//Escribe tu código aqui
let string = "Hola, como estas?";

let numero = 42;

let boolean = true;

let nulo = null;

let indefinido; 

let object = {
  nombre: "teresa",
  edad: 99,
  ciudad: "maldivas"
};

let array = ["HTML", "CSS", "JavaScript"];


console.log("String:", string);
console.log("Number:", numero);
console.log("Boolean:", boolean);
console.log("Null:", nulo);
console.log("Undefined:", indefinido);
console.log("Object:", object);
console.log("Array:", array);




//Ejercicio 3: Crea una constante llamada postres con un tipo de dato array que contiene los siguientes elementos: helado, tarta, pastel e imprímelo en la consola. 

//Escribe tu código aquí

const postres = ["helado", "tarta", "pastel"];


//Ejercicio 4: Crea una constante con un tipo de dato objeto llamado coder que contengan dos propiedades, nombre y edad e imprímelo en la consola.

//Escribe tu código aquí
const coder = {
  nombre: "Teresa",
  edad: 28};


//Ejercicio 5: Busca como imprimir en consola el tipo de dato de cada variable que hemos creado.

//Escribe tu código aquí

console.log(string,numero, boolean, nulo, indefinido, object, array);

console.log(Array.isArray(array)); 



//OPERADORES ARITMÉTICOS
//Ejercicio 6: Crea una varible que sume 2 números e imprime el resultado en consola.

//Escribe tu código aquí


let numero10 = 10;
let numero5 = 5;


let suma = numero10 + numero5;


console.log("El resultado de la suma es:", suma);



//Ejercicio 7: Crea una varible que reste 2 números e imprime el resultado en consola.

//Escribe tu código aquí

// Creamos dos números
let numero20 = 20;
let numero7 = 7;

// Creamos una variable que guarda la resta
let resta = numero3 - numero7;

// Imprimimos el resultado en la consola
console.log("El resultado de la resta es:", resta);


//Ejercicio 8: Crea una varible que multiplique 2 números e imprime el resultado en consola.

//Escribe tu código aquí


let numero6 = 6;
let numero7a = 7;


let multiplicacion = numero6 * numero7a;


console.log("El resultado de la multiplicación es:", multiplicacion);





//Ejercicio 9: Crea una varible que divida 2 números e imprime el resultado en consola.

//Escribe tu código aquí


let numero50 = 50;
let numero5a = 5;


let division = numero50 / numero5a;


console.log("El resultado de la división es:", division);



//OPERADORES DE COMPARACIÓN
// Ejercicio 10: Crea dos variables, la primera con valor 1 y la segunda con valor 2, compara ambas variables dentro de otra variable e imprime en la consola para ver el resultado.

//Escribe tu código aquí


let numero1 = 1;
let numero2 = 2;

let comparacion = numero1 < numero2;


console.log("¿numero1 es mayor que  numero2?:", comparacion);

// Ejercicio 10: Crea otra variable que compare las dos primeras variables creadas en el ejercicio anterior, para que el resultado impreso en la consola sea true.

//Escribe tu código aquí


let numero1a = 1;
let numero2a = 2;

let comparaciontrue = numero1a < numero2a;


console.log("¿numero1 es menor que numero2?:", comparaciontrue);



//Ejercicio 11: completa el ejercicio
/*
let num1 = 15
let num2 = 20

let comparacion = //Realiza la operación de comparación que consideres para que el resultado en consola sea true
console.log(comparacion)
*/

let num1 = 15;
let num2 = 20;

// Comparamos para que el resultado sea true
let comparacione = num1 < num2;

console.log(comparacione);

//Ejercicio 12: completa el ejercicio
/*
let num3 = 1
let num3AsString = "1"

let result = //Realiza la operación de comparación que consideres entre las dos variables dadas, para que el resultado en consola sea false sin usar el comparador de desigualdad
console.log(result) 
*/

let num3 = 1;
let num3AsString = "1";


let result = num3 === num3AsString;

console.log(result);

//Ejercicio 13: completa el ejercicio
/*
let result2 = //Realiza la operación de comparación que consideres con las dos variables del ejercicio anterior para que el resultado en consola sea true.
console.log(result2)
*/

let num3a = 1;
let num3aAsString = "1";

let result2 = num3a == num3aAsString;

console.log(result2);


//OPERADORES DE CADENAS
//Ejercicio 14: Crea una variable con tu nombre y otra variable con tu apellido y crea otra nueva variable con tu nombre completo concatenando las dos variables anteriores e imprime en consola. Debe haber un espacio entre tu nombre y apellido.

//Escribe tu código aquí


let nombre = "Teresa";
let apellido = "García";


let nombreCompleto = nombre + " " + apellido;

console.log(nombreCompleto);



//OPERADORES DE LÓGICA
//Ejercicio 15: Descomenta todo el bloque desde la variable 'a' hasta el 'console.log(res6)' y completa el ejercicio. (Saldrá un error y no podrás
//  visualizar el resultado hasta que termines este ejercicio)


let a = 6;
let b = 3;

// Debe ser true → usamos AND (&&)
let res = a < 10 && b > 1;
console.log(res); // true

// Debe ser false → usamos AND (&&)
let res2 = a < 10 && b < 1;
console.log(res2); // false

// Debe ser false → usamos OR (||), pero ambas condiciones son falsas
let res3 = a == 5 || b == 5;
console.log(res3); // false

// Debe ser true → usamos OR (||), porque la primera condición es verdadera
let res4 = a == 6 || b == 0;
console.log(res4); // true

// Debe ser true → usamos OR (||), porque la segunda condición es verdadera
let res5 = a == 0 || b == 3;
console.log(res5); // true

// Debe ser true → usamos AND (&&), porque ambas condiciones son verdaderas
let res6 = a == 6 && b == 3;
console.log(res6); // true