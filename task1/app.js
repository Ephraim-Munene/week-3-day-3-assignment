// DOM Element Selectors
const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const resultDiv = document.getElementById('result');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// Main function to perform conversion
async function convertCurrency() {
    const amountValue = parseFloat(amountInput.value);
    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    // Validation: Check if amount is valid
    if (isNaN(amountValue) || amountValue <= 0) {
        showError("Please enter a valid amount greater than 0.");
        resultDiv.textContent = "";
        return;
    }

    // Reset status elements before making the call
    hideError();
    resultDiv.textContent = "";
    showLoading();

    try {
        // Fetch exchange rates dynamic based on selected 'From' currency
        const response = await fetch(`https://open.er-api.com/v6/latest/${fromCurrency}`);
        
        if (!response.ok) {
            throw new Error("Network response was not stable.");
        }

        const data = await response.json();

        if (data.result === "error") {
            throw new Error("Failed to pull currency rates.");
        }

        // Get target conversion rate
        const rate = data.rates[toCurrency];
        if (!rate) {
            throw new Error("Selected target currency rate not found.");
        }

        // Compute total conversion
        const convertedAmount = amountValue * rate;

        // Display formatting matching assignment specs
        // Using toLocaleString keeps big numbers clean with thousands separators
        const formattedAmount = amountValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const formattedResult = convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resultDiv.textContent = `${fromCurrency} ${formattedAmount} = ${toCurrency} ${formattedResult}`;

    } catch (err) {
        console.error(err);
        showError("Failed to fetch current exchange rates. Please check your connection or try again later.");
    } finally {
        hideLoading();
    }
}

// Interactivity feature: Swap values
function swapCurrencies() {
    const temporaryValue = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temporaryValue;
    
    // Automatically recalculate if an assignment value is ready
    if (amountInput.value && !isNaN(parseFloat(amountInput.value))) {
        convertCurrency();
    }
}

// Utility Helper functions for UI State Management
function showLoading() { loadingDiv.classList.remove('hidden'); }
function hideLoading() { loadingDiv.classList.add('hidden'); }
function showError(msg) { errorDiv.textContent = msg; errorDiv.classList.remove('hidden'); }
function hideError() { errorDiv.classList.add('hidden'); }

// Event Listeners
convertBtn.addEventListener('click', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);

// Optional: Automatically load a base calculation on start up
window.addEventListener('load', convertCurrency);