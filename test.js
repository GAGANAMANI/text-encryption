const { encrypt, decrypt } = require('./encryption');

const message = "Hello Internship";
const encrypted = encrypt(message);
const decrypted = decrypt(encrypted);

console.log("Original:", message);
console.log("Encrypted:", encrypted);
console.log("Decrypted:", decrypted);
