
// features/calculator.js

/**
 * Suma todos los números de un arreglo.
 * Retorna 0 si el arreglo está vacío.
 */
function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('La función sum espera un arreglo de números');
  }

  return numbers.reduce((acc, n) => {
    if (typeof n !== 'number' || Number.isNaN(n)) {
      throw new TypeError('Todos los elementos deben ser números');
    }
    return acc + n;
  }, 0);
}

module.exports = { sum };

