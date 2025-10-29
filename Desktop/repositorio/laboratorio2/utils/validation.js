// utils/validation.js

function validateEmail(email) {
  if (!email) {
    throw new Error('El email no puede estar vacío');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

module.exports = { validateEmail };

