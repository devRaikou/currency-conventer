// DOM Elements
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const resultAmount = document.getElementById('resultAmount');
const resultRate = document.getElementById('resultRate');
const errorDiv = document.getElementById('error');
const lastUpdate = document.getElementById('lastUpdate');

// API Base URL
const API_URL = window.location.origin + '/api';

// Convert currency
async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Hide error
    errorDiv.style.display = 'none';

    // Validation
    if (!amount || amount <= 0) {
        showError('Lütfen geçerli bir miktar girin');
        return;
    }

    // Show loading state
    convertBtn.classList.add('loading');
    convertBtn.disabled = true;

    try {
        const response = await fetch(`${API_URL}/convert`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ from, to, amount: parseFloat(amount) })
        });

        const data = await response.json();

        if (data.success) {
            // Display result with animation
            resultAmount.style.opacity = '0';
            setTimeout(() => {
                resultAmount.textContent = `${data.result.toLocaleString('tr-TR', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })} ${to}`;
                resultRate.textContent = `Dönüştürme oranı: 1 ${from} = ${data.rate.toLocaleString('tr-TR', {
                    minimumFractionDigits: 6,
                    maximumFractionDigits: 6
                })} ${to}`;
                resultAmount.style.opacity = '1';
            }, 150);

            // Update timestamp
            updateTimestamp(data.timestamp);
        } else {
            showError(data.error || 'Bir hata oluştu');
        }
    } catch (error) {
        showError('Bağlantı hatası. Lütfen tekrar deneyin.');
        console.error('Error:', error);
    } finally {
        convertBtn.classList.remove('loading');
        convertBtn.disabled = false;
    }
}

// Swap currencies
function swapCurrencies() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    // Auto convert if amount is entered
    if (amountInput.value && amountInput.value > 0) {
        convertCurrency();
    }
}

// Show error message
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// Update timestamp
function updateTimestamp(timestamp) {
    if (timestamp) {
        const date = new Date(timestamp);
        lastUpdate.textContent = `Son güncelleme: ${date.toLocaleString('tr-TR')}`;
    }
}

// Load initial rates on page load
async function loadRates() {
    try {
        const response = await fetch(`${API_URL}/rates`);
        const data = await response.json();
        
        if (data.success) {
            updateTimestamp(data.lastUpdate);
        }
    } catch (error) {
        console.error('Error loading rates:', error);
    }
}

// Event listeners
convertBtn.addEventListener('click', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);

// Convert on Enter key
amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});

// Auto-convert on currency change
fromCurrency.addEventListener('change', () => {
    if (amountInput.value && amountInput.value > 0) {
        convertCurrency();
    }
});

toCurrency.addEventListener('change', () => {
    if (amountInput.value && amountInput.value > 0) {
        convertCurrency();
    }
});

// Auto-convert on amount change (debounced)
let debounceTimer;
amountInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        if (amountInput.value && amountInput.value > 0) {
            convertCurrency();
        }
    }, 500);
});

// Load rates on page load
loadRates();

// Initial conversion
if (amountInput.value && amountInput.value > 0) {
    convertCurrency();
}
