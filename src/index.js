import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css';
import Swal from 'sweetalert2';

document.addEventListener('DOMContentLoaded', () => {
  const inputPolaca = document.getElementById('inputPolaca');
  const operacionNormal = document.getElementById('operacionNormal');
  const resultado = document.getElementById('resultado');
  const btnConvertir = document.getElementById('btnConvertir');
  const btnAlmacenar = document.getElementById('btnAlmacenar');
  const btnLimpiar = document.getElementById('btnLimpiar');
  const historial = document.getElementById('historial');

  let ultimaOperacion = '';
  let ultimoResultado = '';

  function polacaPrefijaAInfija(tokens) {
    const pila = [];

    for (let i = tokens.length - 1; i >= 0; i--) {
      const token = tokens[i];

      if (!isNaN(token)) {
        pila.push(token);
      } else if (['+', '-', '*', '/'].includes(token)) {
        const a = pila.pop();
        const b = pila.pop();
        if (a === undefined || b === undefined) throw new Error("Expresión inválida");
        pila.push(`(${a} ${token} ${b})`);
      } else {
        throw new Error("Símbolo inválido");
      }
    }

    if (pila.length !== 1) throw new Error("Expresión inválida");
    return pila[0];
  }

  function evaluar(expresion) {
    return Function(`'use strict'; return (${expresion});`)();
  }

  btnConvertir.addEventListener('click', () => {
    const expr = inputPolaca.value.trim();

    if (expr === '') {
      Swal.fire({
        icon: 'warning',
        title: 'Campo vacío',
        text: 'Por favor, ingresa una operación en notación polaca (prefija).',
      });
      return;
    }

    try {
      const tokens = expr.split(/\s+/);
      const infija = polacaPrefijaAInfija(tokens);
      const valor = evaluar(infija);

      operacionNormal.textContent = infija;
      resultado.textContent = valor;

      ultimaOperacion = infija;
      ultimoResultado = valor;
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error en la operación',
        text: 'Revisa la notación. Ejemplo válido: "* + 3 3 2"',
      });
      operacionNormal.textContent = '---';
      resultado.textContent = '---';
    }
  });

  btnAlmacenar.addEventListener('click', () => {
    if (!ultimaOperacion || ultimoResultado === '') {
      Swal.fire({
        icon: 'info',
        title: 'Sin datos',
        text: 'Primero convierte y calcula una operación.',
      });
      return;
    }

    const li = document.createElement('li');
    li.classList.add('list-group-item');
    li.innerHTML = `
      <strong>Operación:</strong> ${ultimaOperacion} <br>
      <strong>Resultado:</strong> ${ultimoResultado}
    `;
    historial.prepend(li);

    Swal.fire({
      icon: 'success',
      title: 'Guardado',
      text: 'La operación se almacenó en el historial.',
      timer: 1200,
      showConfirmButton: false
    });
  });

  btnLimpiar.addEventListener('click', () => {
    inputPolaca.value = '';
    operacionNormal.textContent = '---';
    resultado.textContent = '---';
    historial.innerHTML = '';
    ultimaOperacion = '';
    ultimoResultado = '';

    Swal.fire({
      icon: 'info',
      title: 'Limpieza completa',
      text: 'Se ha limpiado todo correctamente.',
      timer: 1000,
      showConfirmButton: false
    });
  });
});
