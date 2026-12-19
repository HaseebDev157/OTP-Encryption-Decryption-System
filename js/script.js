
// Get HTML elements
const plainText = document.getElementById("plainText");
const encryptionKey = document.getElementById("encryptionKey");

const generateKeyBtn =
    document.getElementById("generateKeyBtn");

const encryptBtn =
    document.getElementById("encryptBtn");

const encryptedOutput =
    document.getElementById("encryptedOutput");


// Generate random key button
generateKeyBtn.addEventListener("click", function () {

    const message = plainText.value;

    const letterCount =
        (message.match(/[a-z]/gi) || []).length;

    if (letterCount === 0) {
        alert("Please enter a message first!");
        return;
    }

    const key = generateRandomKey(letterCount);

    encryptionKey.value = key;

});


// Encryption button
encryptBtn.addEventListener("click", function () {

    const message = plainText.value;
    const key = encryptionKey.value.trim();

    try {

        if (message.length === 0) {
            throw new Error("Please enter a message!");
        }

        const result = encryptMessage(message, key);

        encryptedOutput.textContent = result;

    } catch (error) {

        alert(error.message);

    }

});



// ===================================
// DECRYPTION BUTTON
// ===================================

const cipherTextInput =
    document.getElementById("cipherText");

const decryptionKeyInput =
    document.getElementById("decryptionKey");

const decryptBtn =
    document.getElementById("decryptBtn");

const decryptedOutput =
    document.getElementById("decryptedOutput");


// Decryption button event
decryptBtn.addEventListener("click", function () {

    const message = cipherTextInput.value;

    const key = decryptionKeyInput.value.trim();

    try {

        if (message.length === 0) {
            throw new Error("Please enter ciphertext!");
        }

        // Call decryption function
        const result = decryptMessage(message, key);

        // Display original message
        decryptedOutput.textContent = result;

    } catch (error) {

        alert(error.message);

    }

});



// ===================================
// OTP ALGORITHM DEMONSTRATION
// ===================================

const demoBtn = document.getElementById("demoBtn");

demoBtn.addEventListener("click", function () {

    const message =
        document.getElementById("demoPlainText").value;

    const key =
        document.getElementById("demoKey").value.trim().toUpperCase();

    const output =
        document.getElementById("demoOutput");

    const letterCount =
        (message.match(/[a-z]/gi) || []).length;

    if (letterCount === 0 ||
        !/^[A-Z]+$/.test(key) ||
        key.length !== letterCount) {

        output.textContent =
            "Enter a valid message and a key with one letter per alphabetic character.";

        return;
    }

    let html = `
        <h3>Encryption Calculation</h3>

        <table>
            <tr>
                <th>Plain</th>
                <th>P</th>
                <th>Key</th>
                <th>K</th>
                <th>Calculation</th>
                <th>Result</th>
            </tr>
    `;

    let keyIndex = 0;

    for (const char of message) {

        if (/[a-z]/i.test(char)) {

            const p =
                char.toUpperCase().charCodeAt(0) - 65;

            const k =
                key.charCodeAt(keyIndex) - 65;

            const c = (p + k) % 26;

            const result =
                String.fromCharCode(c + 65);

            html += `
                <tr>
                    <td>${char}</td>
                    <td>${p}</td>
                    <td>${key[keyIndex]}</td>
                    <td>${k}</td>
                    <td>(${p} + ${k}) % 26</td>
                    <td>${result}</td>
                </tr>
            `;

            keyIndex++;

        }
    }

    html += "</table>";

    output.innerHTML = html;

});
