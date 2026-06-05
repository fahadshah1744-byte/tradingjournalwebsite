// DOM Elements ko select karna
const tradeForm = document.getElementById('trade-form');
const pairInput = document.getElementById('pair');
const typeInput = document.getElementById('type');
const pnlInput = document.getElementById('pnl');
const tradesList = document.getElementById('trades-list');
const totalPLDisplay = document.getElementById('total-pl');
const totalTradesDisplay = document.getElementById('total-trades');

// LocalStorage se trades load karna ya khali array banana
let trades = JSON.parse(localStorage.getItem('trades')) || [];

// Function: Dashboard ke calculation automatic update karne ke liye
function updateDashboard() {
    let totalPL = 0;
    tradesList.innerHTML = ''; // Pehle se maujood list clear karein

    trades.forEach((trade, index) => {
        totalPL += trade.pnl;

        // Table Row create karna
        const row = document.createElement('tr');

        // Profit/Loss ke hisab se color text class select karna
        const pnlClass = trade.pnl >= 0 ? 'text-profit' : 'text-loss';
        const formattedPnL = trade.pnl >= 0 ? `+$${trade.pnl.toFixed(2)}` : `-$${Math.abs(trade.pnl).toFixed(2)}`;

        row.innerHTML = `
            <td><strong>${trade.pair.toUpperCase()}</strong></td>
            <td><span class="${trade.type === 'BUY' ? 'text-profit' : 'text-loss'}">${trade.type}</span></td>
            <td class="${pnlClass}">${formattedPnL}</td>
            <td>
                <button class="btn-delete" onclick="deleteTrade(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        `;

        tradesList.appendChild(row);
    });

    // Total Profit / Loss display logic aur dynamic coloring
    totalPLDisplay.textContent = totalPL >= 0 ? `+$${totalPL.toFixed(2)}` : `-$${Math.abs(totalPL).toFixed(2)}`;
    if (totalPL > 0) {
        totalPLDisplay.className = 'text-profit';
    } else if (totalPL < 0) {
        totalPLDisplay.className = 'text-loss';
    } else {
        totalPLDisplay.className = '';
    }

    // Total trades ka count update karna
    totalTradesDisplay.textContent = trades.length;

    // Data browser me save karna
    localStorage.setItem('trades', JSON.stringify(trades));
}

// Function: Naya trade add karne ke liye
tradeForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Form reload hone se rokna

    const newTrade = {
        pair: pairInput.value.trim(),
        type: typeInput.value,
        pnl: parseFloat(pnlInput.value)
    };

    trades.push(newTrade);
    updateDashboard();

    // Form inputs clear karna next entry ke liye
    pairInput.value = '';
    pnlInput.value = '';
    pairInput.focus();
});

// Function: Trade delete karne ke liye
function deleteTrade(index) {
    trades.splice(index, 1); // Array se item remove karna
    updateDashboard(); // UI refresh karna
}

// Pehli baar page load hone par data show karna
updateDashboard();