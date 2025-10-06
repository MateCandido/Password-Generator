const generatePasswordSpan = document.querySelector("#generate-password");
const generatePasswordButton = document.querySelector("#generate-password-button");
const generateOptionsDiv = document.querySelector("#generate-options");
const generatedPasswordDiv = document.querySelector("#generated-password");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmpassword");
const passwordDisplay = document.querySelector("#generated-password h4");
const copyPasswordButton = document.querySelector("#copy-password");

const lengthInput = document.querySelector("#length");
const lettersInput = document.querySelector("#letters");
const numbersInput = document.querySelector("#numbers");
const symbolsInput = document.querySelector("#symbols");

const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()-_=+[]{}|;:,.<>?";

const generatePassword = () => {
    let password = "";
    let charPool = lowerCaseChars;

    const passwordLength = +lengthInput.value;

    if (lettersInput.checked) {
        charPool += upperCaseChars;
    }
    if (numbersInput.checked) {
        charPool += numberChars;
    }
    if (symbolsInput.checked) {
        charPool += symbolChars;
    }

    if (!lettersInput.checked && !numbersInput.checked && !symbolsInput.checked) {

        return "Select at least one character type!";
    }

    for (let i = 0; i < passwordLength; i++) {
        const randomNumber = Math.floor(Math.random() * charPool.length);
        password += charPool.substring(randomNumber, randomNumber + 1);
    }

    return password;
};

generatePasswordSpan.addEventListener("click", () => {
    generateOptionsDiv.classList.toggle("hide");
});

generatePasswordButton.addEventListener("click", (e) => {
    e.preventDefault();

    const newPassword = generatePassword();

    passwordDisplay.innerText = newPassword;
    passwordInput.value = newPassword;
    confirmPasswordInput.value = newPassword;

    generatedPasswordDiv.style.display = "flex";
});

copyPasswordButton.addEventListener("click", (e) => {
    e.preventDefault();

    const passwordToCopy = passwordDisplay.innerText;

    navigator.clipboard.writeText(passwordToCopy).then(() => {
        copyPasswordButton.innerText = "Copied!";
        setTimeout(() => {
            copyPasswordButton.innerText = "Copy";
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
});