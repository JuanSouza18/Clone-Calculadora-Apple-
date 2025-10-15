// scripts/script.js
class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    delete() {
        if (this.shouldResetDisplay) {
            this.clear();
            return;
        }

        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetDisplay) {
            this.currentOperand = '0';
            this.shouldResetDisplay = false;
        }

        if (number === '.' && this.currentOperand.includes('.')) {
            return;
        }

        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
        
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;

        if (this.previousOperand !== '') {
            this.calculate();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.shouldResetDisplay = true;
    }

    calculate() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Erro: Divisão por zero!');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = this.formatResult(computation);
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    formatResult(result) {
        if (!isFinite(result)) {
            return 'Erro';
        }

        // Converte para string e verifica se tem muitas casas decimais
        const resultString = result.toString();
        
        if (resultString.length > 12) {
            // Se for um número muito grande ou com muitas casas decimais
            if (Math.abs(result) > 999999999999) {
                return result.toExponential(6);
            } else {
                // Arredonda para caber no display
                return parseFloat(result.toPrecision(12)).toString();
            }
        }
        
        return resultString;
    }

    toggleSign() {
        if (this.currentOperand === '0') return;
        
        if (this.currentOperand.startsWith('-')) {
            this.currentOperand = this.currentOperand.slice(1);
        } else {
            this.currentOperand = '-' + this.currentOperand;
        }
        this.updateDisplay();
    }

    calculatePercentage() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        
        this.currentOperand = (current / 100).toString();
        this.updateDisplay();
    }

    updateDisplay() {
        // Limita o comprimento do display para 12 caracteres
        let displayValue = this.currentOperand;
        
        if (displayValue.length > 12) {
            if (displayValue.includes('.')) {
                // Para números decimais, tenta arredondar
                const num = parseFloat(displayValue);
                displayValue = this.formatResult(num);
            } else if (!isNaN(displayValue)) {
                // Para números inteiros muito grandes
                displayValue = parseFloat(displayValue).toExponential(6);
            }
        }

        this.display.textContent = displayValue;
    }

    handleKeyboardInput(event) {
        const { key } = event;
        
        if (/[0-9]/.test(key)) {
            this.appendNumber(key);
        } else if (key === '.') {
            this.appendNumber('.');
        } else if (key === '+') {
            this.chooseOperation('+');
        } else if (key === '-') {
            this.chooseOperation('-');
        } else if (key === '*') {
            this.chooseOperation('×');
        } else if (key === '/') {
            event.preventDefault();
            this.chooseOperation('÷');
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            this.calculate();
        } else if (key === 'Escape' || key === 'Delete') {
            this.clear();
        } else if (key === 'Backspace') {
            this.delete();
        } else if (key === '%') {
            this.calculatePercentage();
        }
    }

    setupEventListeners() {
        // Event listeners para os botões
        document.getElementById('backspace').addEventListener('click', () => {
            this.delete();
        });

        document.getElementById('ac').addEventListener('click', () => {
            this.clear();
        });

        document.getElementById('some').addEventListener('click', () => {
            this.toggleSign();
        });

        document.getElementById('porcentagem').addEventListener('click', () => {
            this.calculatePercentage();
        });

        // Operações
        document.getElementById('divi').addEventListener('click', () => {
            this.chooseOperation('÷');
        });

        document.getElementById('multi').addEventListener('click', () => {
            this.chooseOperation('×');
        });

        document.getElementById('sub').addEventListener('click', () => {
            this.chooseOperation('-');
        });

        document.getElementById('plus').addEventListener('click', () => {
            this.chooseOperation('+');
        });

        document.querySelector('button:last-child').addEventListener('click', () => {
            this.calculate();
        });

        // Números
        document.getElementById('zero').addEventListener('click', () => {
            this.appendNumber('0');
        });

        document.getElementById('one').addEventListener('click', () => {
            this.appendNumber('1');
        });

        document.getElementById('two').addEventListener('click', () => {
            this.appendNumber('2');
        });

        document.getElementById('tree').addEventListener('click', () => {
            this.appendNumber('3');
        });

        document.getElementById('fort').addEventListener('click', () => {
            this.appendNumber('4');
        });

        document.getElementById('five').addEventListener('click', () => {
            this.appendNumber('5');
        });

        document.getElementById('six').addEventListener('click', () => {
            this.appendNumber('6');
        });

        document.getElementById('seven').addEventListener('click', () => {
            this.appendNumber('7');
        });

        document.getElementById('eight').addEventListener('click', () => {
            this.appendNumber('8');
        });

        document.getElementById('nine').addEventListener('click', () => {
            this.appendNumber('9');
        });

        // Ponto decimal
        document.querySelector('button:nth-last-child(3)').addEventListener('click', () => {
            this.appendNumber('.');
        });

        // Suporte ao teclado
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardInput(event);
        });

        // Prevenir comportamento padrão de teclas especiais
        document.addEventListener('keydown', (event) => {
            if (['=', '+', '-', '*', '/'].includes(event.key)) {
                event.preventDefault();
            }
        });
    }
}

// Inicializar a calculadora quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});