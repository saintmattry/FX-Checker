const amount = document.getElementById("amount");
const result = document.getElementById("result");
const from = document.getElementById("from");
const to = document.getElementById("to");
const swapBtn = document.getElementById("swapBtn");
const rateText = document.getElementById("rateText");

const rates = {
    USD: {
        EUR: 0.8530,
        GBP: 0.74,
        USD: 1
    },
    EUR: {
        USD: 1.17,
        GBP: 0.87,
        EUR: 1
    },
    GBP: {
        USD: 1.35,
        EUR: 1.15,
        GBP: 1
    }
};

function convertCurrency() {

    let value = amount.value;
    let rate = rates[from.value][to.value];

    let converted = (value * rate).toFixed(2);

    result.value = converted;

    rateText.innerText =
        `1 ${from.value} = ${rate} ${to.value}`;
}

amount.addEventListener("input", convertCurrency);
from.addEventListener("change", convertCurrency);
to.addEventListener("change", convertCurrency);

swapBtn.addEventListener("click", () => {

    let temp = from.value;
    from.value = to.value;
    to.value = temp;

    convertCurrency();
});

convertCurrency();


// CHART

const ctx = document.getElementById("fxChart");

new Chart(ctx, {
    type: "line",

    data: {
        labels: [
            "Apr 14","Apr 18","Apr 21",
            "Apr 24","Apr 28","May 2",
            "May 6","May 10","May 14"
        ],

        datasets: [{
            data: [
                0.855,0.851,0.854,0.846,
                0.849,0.842,0.858,0.860,0.853
            ],

            borderColor: "#d6ff3e",
            borderWidth: 3,
            tension: 0.4,
            fill: true,

            backgroundColor: "rgba(214,255,62,0.18)",

            pointRadius: 0
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            x: {
                ticks: {
                    color: "#666"
                },
                grid: {
                    color: "#1f1f1f"
                }
            },

            y: {
                ticks: {
                    color: "#666"
                },
                grid: {
                    color: "#1f1f1f"
                }
            }
        }
    }
});