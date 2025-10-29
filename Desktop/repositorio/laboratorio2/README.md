# Laboratorio 2 - Versiones Git

Este proyecto contiene ejemplos prácticos para aprender control de versiones con Git.

## Funcionalidades

- *Función de suma:* se encuentra en features/calculator.js.
- *Validación de email:* se encuentra en utils/validation.js.

## Ejemplo de uso

```javascript
const { sum } = require('./features/calculator');
const { validateEmail } = require('./utils/validation');

console.log(sum([1, 2, 3])); // 6
console.log(validateEmail('correo@ejemplo.com')); // true

