
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convert");
const swapBtn = document.getElementById("swap");

const result = document.getElementById("result");
const rateText = document.getElementById("rate");
const error = document.getElementById("error");

// Currency conversion function
async function convertCurrency() {

    const value = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    error.textContent = "";
    result.textContent = "Converting...";
    rateText.textContent = "";

    if (!amount.value || !Number.isFinite(value) || value <= 0) {
        result.textContent = "Enter a valid amount";
        return;
    }

    try {

        // Fetch exchange rates
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates[to]) {
            throw new Error("Currency not supported");
        }

        // Get conversion rate
        const exchangeRate = data.rates[to];

        // Calculate converted amount
        const convertedAmount = value * exchangeRate;

        result.textContent =
            `${value} ${from} = ${convertedAmount.toFixed(2)} ${to}`;

        rateText.textContent =
            `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;

    } 
    catch (err) {
        result.textContent = "Conversion failed";
        error.textContent = err.message;
    }
}

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Swap currencies
swapBtn.addEventListener("click", () => {

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});
