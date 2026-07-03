 document.getElementById("back-to-browser").addEventListener("click", function () {
    window.location.href = "home.html"; 
});

function loadHistory() {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
    let historyList = document.getElementById("history-list");
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML = "<p>No history available.</p>";
        return;
    }

    history.forEach((entry, index) => {
        let listItem = document.createElement("li");
        listItem.innerHTML = `
            <strong>🔎 ${entry.query}</strong>  
            <a href="${entry.url}" target="_self">${entry.url}</a>
            <span class="time">${entry.timestamp}</span>
            <button class="remove-history" onclick="removeHistory(${index})">❌</button>
        `;
        historyList.appendChild(listItem);
    });
}

function removeHistory(index) {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
    history.splice(index, 1); 
    localStorage.setItem("searchHistory", JSON.stringify(history));
    loadHistory(); 
}

document.getElementById("clear-history").addEventListener("click", function () {
    localStorage.removeItem("searchHistory");
    loadHistory();
});

loadHistory();
