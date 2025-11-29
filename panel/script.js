const form = document.getElementById('registerForm');
const submitBtn = document.getElementById('submitBtn');

const firstNameInput = document.getElementById('firstName');
const lastNameInput  = document.getElementById('lastName');
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const showPassword   = document.getElementById('showPassword');

const fields = {
    firstName: false,
    lastName: false,
    email: false,
    password: false
};

function setValid(input, message = "") {
    const error = input.nextElementSibling;
    error.textContent = message;
    input.classList.remove("invalid");
    input.classList.add("valid");
}

function setInvalid(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
    input.classList.remove("valid");
    input.classList.add("invalid");
}

// перевірка Ім'я / Прізвище
function validateName(input) {
    const value = input.value.trim();

    // Перша літера велика (укр або англ), далі лише букви (укр/англ)
    const regex = /^[A-ZА-ЯІЇЄҐ][A-Za-zА-Яа-яІЇЄҐієї']+$/u;

    if (value === "") {
        setInvalid(input, "Поле є обов’язковим");
        return false;
    }

    if (!regex.test(value)) {
        setInvalid(input, "Починатися з великої літери. Лише українські або англійські букви.");
        return false;
    }

    setValid(input);
    return true;
}

// перевірка Email
function validateEmail(input) {
    const value = input.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        setInvalid(input, "Поле є обов’язковим");
        return false;
    }

    if (!regex.test(value)) {
        setInvalid(input, "Невірний формат e-mail");
        return false;
    }

    setValid(input);
    return true;
}

// перевірка Пароля
function validatePassword(input) {
    const value = input.value;

    if (value === "") {
        setInvalid(input, "Поле є обов’язковим");
        return false;
    }

    const rules = [
        { regex: /.{8,}/,        msg: "Мінімум 8 символів" },
        { regex: /[A-Z]/,        msg: "Пароль має містити хоча б одну велику літеру" },
        { regex: /[a-z]/,        msg: "Пароль має містити хоча б одну маленьку літеру" },
        { regex: /\d/,           msg: "Пароль має містити хоча б одну цифру" },
        { regex: /[!@#$%^&*]/,   msg: "Пароль має містити хоча б один спецсимвол (!@#$%^&*)" }
    ];

    const failed = rules.find(r => !r.regex.test(value));
    if (failed) {
        setInvalid(input, failed.msg);
        return false;
    }

    setValid(input);
    return true;
}

// оновлення стану кнопки
function updateSubmitState() {
    submitBtn.disabled = !(
        fields.firstName &&
        fields.lastName &&
        fields.email &&
        fields.password
    );
}

// live-валідація
firstNameInput.addEventListener("input", () => {
    fields.firstName = validateName(firstNameInput);
    updateSubmitState();
});

lastNameInput.addEventListener("input", () => {
    fields.lastName = validateName(lastNameInput);
    updateSubmitState();
});

emailInput.addEventListener("input", () => {
    fields.email = validateEmail(emailInput);
    updateSubmitState();
});

passwordInput.addEventListener("input", () => {
    fields.password = validatePassword(passwordInput);
    updateSubmitState();
});

// показ / приховування пароля
showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
});

// відправка форми
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // на всякий випадок ще раз перевіряємо всі поля
    fields.firstName = validateName(firstNameInput);
    fields.lastName  = validateName(lastNameInput);
    fields.email     = validateEmail(emailInput);
    fields.password  = validatePassword(passwordInput);
    updateSubmitState();

    if (!submitBtn.disabled) {
        alert(
            "Дані коректні!\n" +
            "Ім'я: " + firstNameInput.value + "\n" +
            "Прізвище: " + lastNameInput.value + "\n" +
            "Email: " + emailInput.value
        );
        console.log({
            firstName: firstNameInput.value,
            lastName: lastNameInput.value,
            email: emailInput.value
        });
    }
});
