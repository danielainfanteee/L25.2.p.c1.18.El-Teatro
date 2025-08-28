/* En un teatro hay cierta cantidad de entradas para niños y para adultos. Las de adulto
cuestan $10, las de niños $5. Cuando llega una familia se indica la cantidad de adultos y niños que 
asisten. Determinar:

a) Cuánto paga cada familia.
b) Cuánto recibe el teatro en total.

Cuando se analizaron preliminarmente los requerimientos, se observó que habiendo 20 netradas 
para niños y 10 para adultos, y procesando las familias Gil (con 3 niños y 2 adultos), 
Ramos (con 5 niños y 1 adulto), Pérez (con 4 adultos) y Carmona (con 1 adulto y 2 niños), la salida
debería ser como la siguiente: */

import Cl_Familia from "./Cl_Familia";
import Cl_Teatro from "./Cl_Teatro";

let familia1: Cl_Familia = new Cl_Familia(3, 2);
let familia2: Cl_Familia = new Cl_Familia(5, 1);
let familia3: Cl_Familia = new Cl_Familia(0, 4);
let familia4: Cl_Familia = new Cl_Familia(2, 1);

let teatro: Cl_Teatro = new Cl_Teatro();
teatro.procesarFamilia(familia1);
teatro.procesarFamilia(familia2);
teatro.procesarFamilia(familia3);
teatro.procesarFamilia(familia4);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> EL TEATRO </h1>`;
    salida.innerHTML += `<p> La familia Gil debe pagar $${familia1.totalPorFamilia()}</p>`;
    salida.innerHTML += `<p> La familia Ramos debe pagar $${familia2.totalPorFamilia()}</p>`;
    salida.innerHTML += `<p> La familia Pérez debe pagar $${familia3.totalPorFamilia()}</p>`;
    salida.innerHTML += `<p> La familia Carmona debe pagar $${familia4.totalPorFamilia()}</p>`;
    salida.innerHTML += `<p> El teatro recibe $${teatro.montoTotal()} en total</p>`;
} else {
    console.log("Elemento no encontrado");
}