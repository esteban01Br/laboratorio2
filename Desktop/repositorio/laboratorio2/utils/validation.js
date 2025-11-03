// utils/validation.js

/**
 * Valida si un string tiene formato de email.
 * Retorna true si es válido, false si no.
 */

function validateEmail(email) {
  if (typeof email !== 'string') {
    throw new TypeError('El parámetro debe ser un string');
  }

  // Expresión regular para validar formato de correo electrónico
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

module.exports = { validateEmail };
