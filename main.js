const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthInput = document.getElementById('length-input');
const minusBtn = document.getElementById('minus-btn');
const plusBtn = document.getElementById('plus-btn');

const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');

const strengthBar = document.getElementById('strength-bar');
const combinationsDisplay = document.getElementById('combinations-display');

const chars = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

// Controles numéricos (+ e -)
minusBtn.addEventListener('click', () => {
    let val = parseInt(lengthInput.value);
    if (val > parseInt(lengthInput.min)) {
        lengthInput.value = val - 1;
        generatePassword();
    }
});

plusBtn.addEventListener('click', () => {
    let val = parseInt(lengthInput.value);
    if (val < parseInt(lengthInput.max)) {
        lengthInput.value = val + 1;
        generatePassword();
    }
});

// Atualiza em tempo real ao clicar nas propriedades
[uppercaseCheck, lowercaseCheck, numbersCheck, symbolsCheck].forEach(checkbox => {
    checkbox.addEventListener('change', generatePassword);
});

// Lógica de cálculo matemático da segurança da senha
function updateStrength(poolSize, length) {
    if (poolSize === 0 || length === 0) {
        strengthBar.style.width = '0%';
        combinationsDisplay.textContent = '0';
        return;
    }

    // poolSize elevado a length (total de combinações matemáticas)
    const combinations = Math.pow(poolSize, length);
    combinationsDisplay.textContent = Math.round(combinations).toLocaleString('pt-BR');

    // Regra de preenchimento proporcional baseada na segurança real
    let percentage = 0;
    if (poolSize <= 26 && length <= 12) {
        percentage = 45; // Replica exatamente o estado amarelo médio do vídeo
    } else if (poolSize > 26 && length < 12) {
        percentage = 70;
    } else if (poolSize >= 26 && length >= 12) {
        percentage = 100;
    } else {
        percentage = 20;
    }

    strengthBar.style.width = `${percentage}%`;
}

// Geração da string aleatória
function generatePassword() {
    let allowedChars = '';
    let poolSize = 0;
    let password = '';

    if (uppercaseCheck.checked) { allowedChars += chars.uppercase; poolSize += 26; }
    if (lowercaseCheck.checked) { allowedChars += chars.lowercase; poolSize += 26; }
    if (numbersCheck.checked) { allowedChars += chars.numbers; poolSize += 10; }
    if (symbolsCheck.checked) { allowedChars += chars.symbols; poolSize += 29; }

    const length = parseInt(lengthInput.value);
    updateStrength(poolSize, length);

    if (allowedChars === '') {
        passwordDisplay.value = '';
        return;
    }
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordDisplay.value = password;
}

// Copiar área de transferência
function copyToClipboard() {
    if (!passwordDisplay.value) return;

    navigator.clipboard.writeText(passwordDisplay.value).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copiado!';
        copyBtn.style.background = '#2f855a';

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#1a365d';
        }, 2000);
    });
}

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Executa a primeira geração estrutural
generatePassword();
