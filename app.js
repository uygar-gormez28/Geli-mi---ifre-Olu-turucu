const lengthSlider = document.querySelector(".pass-length input");
const options = document.querySelectorAll(".option input[type='checkbox']");
const copyIcon = document.querySelector(".input-box .copy-icon");
const passwordInput = document.querySelector(".input-box input");
const passIndicator = document.querySelector(".pass-indicator");
const generateBtn = document.querySelector(".generate-btn");
const passLengthSpan = document.querySelector(".pass-length span");

const characters = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-=",
};

const generatePassword = () => {
  let staticPassword = "";
  let randomPassword = "";
  let excludeDuplicate = false;
  let hasSpaces = false;
  let passLength = lengthSlider.value;

  options.forEach((option) => {
    if (option.checked) {
      if (option.id !== "exc-duplicate" && option.id !== "spaces") {
        staticPassword += characters[option.id];
      } else if (option.id === "spaces") {
        hasSpaces = true;
      } else {
        excludeDuplicate = true;
      }
    }
  });

  if (hasSpaces) {
    staticPassword += " ";
  }

  for (let i = 0; i < passLength; i++) {
    let randomChar = staticPassword[Math.floor(Math.random() * staticPassword.length)];

    if (excludeDuplicate) {
      if (!randomPassword.includes(randomChar)) {
        randomPassword += randomChar;
      } else {
        i--;
      }
    } else {
      randomPassword += randomChar;
    }
  }

  passwordInput.value = randomPassword;
};

const updatePassIndicator = () => {
  if (lengthSlider.value <= 8) {
    passIndicator.classList.remove("medium", "strong");
    passIndicator.classList.add("weak");
  } else if (lengthSlider.value <= 16) {
    passIndicator.classList.remove("weak", "strong");
    passIndicator.classList.add("medium");
  } else {
    passIndicator.classList.remove("weak", "medium");
    passIndicator.classList.add("strong");
  }
};

const updateSlider = () => {
  passLengthSpan.innerText = lengthSlider.value;
  generatePassword();
  updatePassIndicator();
};

const copyPassword = () => {
  navigator.clipboard.writeText(passwordInput.value);
};

// Olay dinleyicileri
lengthSlider.addEventListener("input", updateSlider);
generateBtn.addEventListener("click", generatePassword);
copyIcon.addEventListener("click", copyPassword);
document.addEventListener("DOMContentLoaded", () => {
  updateSlider();
});
