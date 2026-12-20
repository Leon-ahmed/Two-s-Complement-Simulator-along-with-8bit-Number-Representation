
// Get input elements
const numberInput = document.getElementById("numberInput");
const inputMode = document.getElementById("inputMode");

// Convert number into 8-bit binary
function toBinary(number) {
    return (number & 255).toString(2).padStart(8, "0");
}

// Read and validate input
function getNumber() {

    let value = numberInput.value.trim();
    let base = Number(inputMode.value);

    if (value === "") {
        return null;
    }

    let valid = {
        2: /^[01]{8}$/,
        8: /^[0-7]{1,3}$/,
        10: /^-?\d+$/,
        16: /^[0-9a-fA-F]{1,2}$/
    };

    if (!valid[base].test(value)) {
        return null;
    }

    let number = parseInt(value, base);

    if (!Number.isSafeInteger(number)) {
        return null;
    }

    // Check decimal input range
    if (base === 10) {

        if (number < -128 || number > 127) {
            return null;
        }

        return number;
    }

    // Check 8-bit range for other bases
    if (number > 255) {
        return null;
    }

    // Convert unsigned value into signed value
    if (number >= 128) {
        number = number - 256;
    }

    return number;
}

// Main calculation
function calculate() {

    let number = getNumber();

    // Check input
    if (number === null) {

        document.getElementById("error").textContent =
            "Enter a valid number within the 8-bit range.";

        return;
    }

    document.getElementById("error").textContent = "";






    // Module 1: Number Base Converter
    let binary = toBinary(number);

    let unsignedNumber = number & 255;

    document.getElementById("decimalResult").textContent = number;

    document.getElementById("binaryResult").textContent = binary;

    document.getElementById("octalResult").textContent =
        unsignedNumber.toString(8).padStart(3, "0");

    document.getElementById("hexResult").textContent =
        unsignedNumber.toString(16).toUpperCase().padStart(2, "0");














    // Module 2: Two's Complement Visualizer
    let positive = Math.abs(number);

    // Original binary
    let original = toBinary(positive);





    // Generate one's complement
    let ones = "";

    for (let i = 0; i < 8; i++) {

        if (original[i] === "0") {
            ones += "1";
        } else {
            ones += "0";
        }
    }

    // Add 1 to one's complement
    let result = parseInt(ones, 2) + 1;

    // Keep only 8 bits
    let twos = toBinary(result);

    // Display conversion steps
    document.getElementById("original").textContent =
        original;

    document.getElementById("ones").textContent =
        ones;

    document.getElementById("addition").textContent =
        ones + " + 1";

    document.getElementById("twos").textContent =
        twos;

    document.getElementById("finalResult").textContent =
        positive === 0 ? "0 = " + twos: "-" + positive + " = " + twos;
}









// Automatic conversion
numberInput.addEventListener("input", calculate);
inputMode.addEventListener("change", calculate);

// Initial calculation
calculate();
