let orden = prompt(
  "Que te gustaria ordenar? \n 1. Helado \n 2. Hamburguesa \n 3. Perro Caliente \n 4. Ensalada",
);

console.log(orden);

if (orden === null) {
  alert("Gracias por tu visita");
}
let ordenNum = parseInt(orden);

if (orden < 1 || orden > 4) {
  alert("El número seleccionado no esta en el menu");
} else {
  switch (orden) {
    case "1":
      alert("Tu pedido fue un helado y tiene un costo de $5.000");
      break;
    case "2":
      alert("Tu pedido fue una hamburguesa y tiene un costo de $15.000");
      break;
    case "3":
      alert("Tu pedido fue un perro caliente y tiene un costo de $12.000");
      break;
    case "4":
      alert("Tu pedido fue una ensalada y tiene un costo de $8.000");
      break;
  }
}
