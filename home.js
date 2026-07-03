function search() {
    let query = document.getElementById("searchQuery").value.trim();
    if (!query) {
        alert("Please enter a search term.");
        return;
    }

    if (query.startsWith("http://") || query.startsWith("https://") || query.startsWith("www.")) {
        window.location.href = query;
    } else {
        let searchURL = "https://www.google.com/search?q=" + encodeURIComponent(query);
        window.location.href = searchURL;
    }
}

function goBack() {
    history.back();
}

function goForward() {
    history.forward();
}

function openBookmarks() {
    window.location.href = "bookmarks.html";
}

function createLeaf() {
    const leaf = document.createElement("img");
    leaf.src = "leaf.png";
    leaf.className = "leaf";
    leaf.style.left = Math.random() * 100 + "vw";
    leaf.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.body.appendChild(leaf);

    setTimeout(() => {
        leaf.remove();
    }, 5000);
}

function toggleDarkMode() {
    let body = document.body;
    let darkModeToggle = document.getElementById("dark-mode-toggle");

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
        darkModeToggle.textContent = "🌞";
    } else {
        localStorage.setItem("darkMode", "disabled");
        darkModeToggle.textContent = "🌙";
    }
}

window.onload = function () {
    let darkModeToggle = document.getElementById("dark-mode-toggle");
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        darkModeToggle.textContent = "🌞";
    } else {
        darkModeToggle.textContent = "🌙";
    }
};

document.getElementById("searchQuery").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        search();
    }
});

setInterval(createLeaf, 1000);

function openIncognito() {
    window.location.href = "incognito.html";
}

let recognition;
let isListening = false;

function startVoiceSearch() {
    const voiceButton = document.getElementById("voice-search-button");

    if (!recognition) {
        recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onresult = function (event) {
            const speechToText = event.results[0][0].transcript;
            document.getElementById('searchQuery').value = speechToText;
            search();
        };

        recognition.onerror = function (event) {
            console.error("Speech recognition error", event.error);
        };

        recognition.onend = function () {
            isListening = false;
            voiceButton.innerHTML = "<span style='font-size: inherit;'>🎤</span>";
        };
    }

    if (!isListening) {
        recognition.start();
        isListening = true;
        voiceButton.innerHTML = "<span style='font-size: inherit;'>🎙️</span>";
    } else {
        recognition.stop();
        isListening = false;
        voiceButton.innerHTML = "<span style='font-size: inherit;'>🎤</span>"; 
    }
}

function addTab() {
    let newTab = window.open("home.html", "_blank");
    if (!newTab) {
        alert("Pop-up blocked! Allow pop-ups for this site.");
    }
}

function saveHistory(url) {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
    history.unshift({ url: url, timestamp: new Date().toLocaleString() }); 
    localStorage.setItem("searchHistory", JSON.stringify(history));
}

function openHistory() {
    window.location.href = "history.html"; 
}

function search() {
    let query = document.getElementById("searchQuery").value.trim();
    if (query === "") return;

    let searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    saveHistory(query, searchUrl);

    window.location.href = searchUrl;
}

function saveHistory(query, url) {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
    
    history.unshift({
        query: query || "Visited Site",
        url: url,
        timestamp: new Date().toLocaleString()
    });

    localStorage.setItem("searchHistory", JSON.stringify(history));
}

document.addEventListener("click", function(event) {
    let target = event.target;
    if (target.tagName === "A" && target.href) {
        saveHistory("Visited Site", target.href);
    }
});

document.getElementById("searchQuery").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        search();
    }
});

function openHistory() {
    window.location.href = "history.html";
}

function saveHistory(query, url) {
    let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
    
    if (history.length > 0 && history[0].query === query) return;

    history.unshift({
        query: query,
        url: url,
        timestamp: new Date().toLocaleString()
    });

    localStorage.setItem("searchHistory", JSON.stringify(history));
}

function toggleDarkMode() {
    let body = document.body;
    let darkModeToggle = document.getElementById("dark-mode-toggle");

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
        darkModeToggle.textContent = "🌞";
    } else {
        localStorage.setItem("darkMode", "disabled");
        darkModeToggle.textContent = "🌙";
    }
}

window.onload = function () {
    let darkModeToggle = document.getElementById("dark-mode-toggle");

    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        darkModeToggle.textContent = "🌞";
    } else {
        darkModeToggle.textContent = "🌙";
    }
};

