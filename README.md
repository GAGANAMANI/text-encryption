\# Text Encryption Using Cryptographic Algorithms



\## Description

This project implements text encryption and decryption using AES-256-CBC

cryptographic algorithm in JavaScript (Node.js).



A random Initialization Vector (IV) is used for every encryption to ensure

unique ciphertexts for identical inputs.



\## Technologies Used

\- JavaScript (Node.js)

\- Built-in crypto module



\## Features

\- AES-256 encryption

\- Random IV generation

\- Secure key handling via environment variable

\- Encryption and decryption support



\## Setup Instructions



1\. Install Node.js

2\. Set encryption key (32 characters):

&nbsp;  setx ENCRYPTION\_KEY "12345678901234567890123456789012"



3\. Run the project:

&nbsp;  node test.js



\## Files

\- encryption.js : Core encryption \& decryption logic

\- test.js       : Runner file for testing



