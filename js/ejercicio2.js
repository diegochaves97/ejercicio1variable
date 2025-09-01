/*  ejercicio2 */

let cateto1 = parseFloat(prompt("ingrese el valor de cateto 1"))
let cateto2 = parseFloat(prompt("ingrese el valor de cateto 2"))

let hipotenusa = Math.sqrt((cateto1 * cateto1) + (cateto2 * cateto2));

document.writeln("el resultado de la hipotenusa es:", hipotenusa) 
console.log("<br> el resultado de la hipotenusa es:", hipotenusa)
