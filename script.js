const API_URL = 'https://neer.mayurherbal.online';

// Add numbers via API and save to database
async function addViaAPI() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;

    if (num1 === '' || num2 === '') {
        alert('Please enter both numbers!');
        return;
    }

    // Call the backend server
    const response = await fetch(`${API_URL}/add?a=${num1}&b=${num2}`);
    const data = await response.json();

    const resultSpan = document.getElementById('result');
    resultSpan.textContent = data.result;
    resultSpan.classList.add('calculated');

    console.log(`Backend calculated: ${num1} + ${num2} = ${data.result}`);
    console.log('This calculation is now SAVED in the database!');

    // Reload history to show new entry
    loadHistory();
}

// Load calculation history from database
async function loadHistory() {
    const historyList = document.getElementById('history-list');

    try {
        const response = await fetch(`${API_URL}/history`);
        const history = await response.json();

        if (history.length === 0) {
            historyList.innerHTML = '<li class="empty">No calculations yet</li>';
            return;
        }

        historyList.innerHTML = history.map(calc =>
            `<li>${calc.num1} + ${calc.num2} = ${calc.result}</li>`
        ).join('');

    } catch (error) {
        historyList.innerHTML = '<li class="error">Server not running</li>';
    }
}

// Load history when page loads
window.onload = loadHistory;
