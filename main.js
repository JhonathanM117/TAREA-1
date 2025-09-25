// Simulador sencillo de un gimnasio

// Constante y variables
const IVA = 0.16;
let clientes = [];
let ingresosTotales = 0;
let mesesTranscurridos = 0;

// Función 1: agregar un cliente
function agregarCliente() {
  let nombre = prompt("Ingresa el nombre del cliente:");
  if (nombre === null || nombre.trim() === "") {
    alert("No ingresaste un nombre válido");
    return;
  }

  let tipoMembresia = confirm("¿El cliente quiere membresía Premium? \n(Aceptar = Sí, Cancelar = No)");
  let meses = parseInt(prompt("¿Cuántos meses de membresía quiere?"), 10);
  if (isNaN(meses) || meses < 1) {
    meses = 1;
  }

  let precio = tipoMembresia ? 900 : 400;
  let subtotal = precio * meses;
  let total = subtotal + subtotal * IVA;

  let cliente = {
    nombre: nombre,
    premium: tipoMembresia,
    mesesRestantes: meses,
    totalPagado: total
  };

  clientes.push(cliente);
  ingresosTotales += total;

  console.log("Cliente agregado:", cliente);
  alert("Cliente agregado: " + nombre + "\nTotal pagado: $" + total.toFixed(2));
}

// Función 2: simular el paso de los meses
function avanzarMeses(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    mesesTranscurridos++;
    console.log("Mes " + mesesTranscurridos);

    // Reducimos meses restantes de cada cliente
    for (let j = clientes.length - 1; j >= 0; j--) {
      clientes[j].mesesRestantes--;
      if (clientes[j].mesesRestantes <= 0) {
        console.log("El cliente " + clientes[j].nombre + " terminó su membresía.");
        clientes.splice(j, 1);
      }
    }
  }
  alert("Se avanzaron " + cantidad + " mes(es). Revisa la consola para ver detalles.");
}

// Función 3: mostrar un reporte
function mostrarReporte() {
  console.log("===== REPORTE =====");
  console.log("Meses transcurridos: " + mesesTranscurridos);
  console.log("Clientes activos: " + clientes.length);
  console.log("Ingresos totales: $" + ingresosTotales.toFixed(2));
  console.log("Lista de clientes:", clientes);
  alert("Reporte generado, revisa la consola.");
}

// Función principal
function iniciarSimulador() {
  alert("Bienvenido al Simulador de Gimnasio");

  let mesesASimular = parseInt(prompt("¿Cuántos meses deseas simular?"), 10);
  if (isNaN(mesesASimular) || mesesASimular < 1) {
    mesesASimular = 1;
  }

  let agregar = confirm("¿Quieres registrar un cliente al inicio?");
  while (agregar) {
    agregarCliente();
    agregar = confirm("¿Quieres agregar otro cliente?");
  }

  avanzarMeses(mesesASimular);
  mostrarReporte();
}

// Activar con el botón
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("startBtn").addEventListener("click", iniciarSimulador);
  console.log("Listo. Haz clic en el botón para iniciar.");
});
