# 🔐 CipherLab – One-Time Pad Encryption System

CipherLab is an educational cryptography project that demonstrates the **One-Time Pad (OTP)** encryption and decryption technique through an interactive web application.

The project helps users understand how plaintext is transformed into ciphertext using a random secret key, how decryption works, and why proper key management is essential for security.

## 🚀 Features

- **OTP Encryption:** Encrypt messages using a generated or manually entered secret key.
- **OTP Decryption:** Recover the original message using the correct secret key.
- **Random Key Generation:** Generate random alphabetic keys using the Web Crypto API.
- **Algorithm Demonstration:** View step-by-step encryption calculations.
- **Security Analysis:** Explore OTP attacks, countermeasures and security properties.
- **OTP History:** Learn about the development of One-Time Pad cryptography.
- **Real-Life Applications:** Explore historical and educational applications.
- **Limitations:** Understand the practical challenges of OTP.
- **References:** Access resources used in the project.
- **Responsive Design:** Interface designed for desktop and mobile screens.

## 🛠️ Technologies Used

- HTML5 – Website structure
- CSS3 – Styling and responsive layout
- JavaScript – Encryption, decryption and interactive functionality
- Web Crypto API – Secure random key generation

## 📂 Project Structure

```text
CipherLab/
│
├── css/
│   └── style.css
│
├── js/
│   ├── encrypt.js
│   ├── decrypt.js
│   └── script.js
│
├── index.html
└── README.md
```
 Live URL: https://otpcipher.netlify.app
## ⚙️ How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/CipherLab.git
   ```

2. Open the project folder in Visual Studio Code.

3. Open `index.html` using the VS Code Live Server extension.

4. Use the navigation menu to explore encryption, decryption, algorithm demonstration and security analysis.

## 🔑 How OTP Encryption Works

The One-Time Pad uses a secret key to encrypt plaintext.

For alphabetic characters, each letter is converted into a number from 0 to 25.

**Encryption Formula:**

```text
C = (P + K) mod 26
```

**Decryption Formula:**

```text
P = (C - K + 26) mod 26
```

Where:

- P = Plaintext value
- K = Secret key value
- C = Ciphertext value

### Example

| Input | Value |
|---|---|
| Plaintext | HELLO |
| Secret Key | XMCKL |
| Ciphertext | EQNVZ |

## 🔒 Security Information

A correctly implemented One-Time Pad provides perfect secrecy when:

- The key is truly random and uniformly distributed.
- The key is as long as the message.
- The key remains secret.
- The key is used only once.

**Educational Disclaimer:** This project is intended for learning and demonstration purposes. It is not a production-ready secure messaging application. The current implementation processes alphabetic characters while preserving spaces, numbers and punctuation. It does not automatically prevent key reuse or provide message authentication.

## 📚 Learning Objectives

- Understand symmetric encryption.
- Learn OTP encryption and decryption.
- Understand random secret key generation.
- Explore perfect secrecy.
- Study cryptographic attacks and countermeasures.
- Practice frontend web development with JavaScript.

## 👨‍💻 Project Information

**Project Name:** CipherLab  
**Project Type:** Information Security / Cryptography  
**Cipher:** One-Time Pad (OTP)  
**Development:** HTML, CSS and JavaScript

## 📄 License

This project is developed for educational and academic purposes.
