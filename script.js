// Mapeamento dos elementos do DOM
const passwordDisplay = document.getElementById('password-display');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');

const chkUpper = document.getElementById('chk-upper');
const chkLower = document.getElementById('chk-lower');
const chkNumbers = document.getElementById('chk-numbers');
const chkSymbols = document.getElementById('chk-symbols');

// Dicionários de caracteres (Os conjuntos matemáticos)
const CHAR_SETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// Atualiza o texto do tamanho dinamicamente na tela
lengthSlider.addEventListener('input', (e) => {
    lengthVal.textContent = e.target.value;
});

// Função principal de geração
function generatePassword() {
    let passwordLength = parseInt(lengthSlider.value);
    let allowedChars = "";
    let generatedPassword = "";

    // Construção do mega conjunto baseado nas escolhas do usuário
    if (chkUpper.checked) allowedChars += CHAR_SETS.upper;
    if (chkLower.checked) allowedChars += CHAR_SETS.lower;
    if (chkNumbers.checked) allowedChars += CHAR_SETS.numbers;
    if (chkSymbols.checked) allowedChars += CHAR_SETS.symbols;

    // Se nenhum checkbox estiver marcado, avisa o usuário
    if (allowedChars.length === 0) {
        alert("Por favor, selecione pelo menos um tipo de caractere!");
        return;
    }

    // Algoritmo Matemático de Seleção Aleatória
    for (let i = 0; i < passwordLength; i++) {
        // Math.random() gera um número decimal entre 0 e 1 (ex: 0.5432)
        // Multiplicamos pelo tamanho do conjunto e usamos Math.floor para arredondar para baixo,
        // obtendo um índice inteiro válido dentro da nossa string.
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        generatedPassword += allowedChars.charAt(randomIndex);
    }

    // Exibe a senha gerada
    passwordDisplay.value = generatedPassword;
}

// Função para copiar para a área de transferência
function copyToClipboard() {
    if (passwordDisplay.value === "" || passwordDisplay.value.startsWith("Sua senha")) {
        return;
    }
    
    passwordDisplay.select();
    navigator.clipboard.writeText(passwordDisplay.value);
    
    // Feedback visual rápido no botão
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Copiado!";
    copyBtn.style.background = "#00b37e";
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = "#4ea8de";
    }, 2000);
}

// Eventos de clique
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Gera uma senha automaticamente ao carregar a página
generatePassword();