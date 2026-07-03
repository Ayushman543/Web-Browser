document.addEventListener("DOMContentLoaded", function () {
    console.log("Incognito Mode Loaded");

    history.pushState(null, null, location.href);
    window.onpopstate = function () {
        history.go(1); 
    };

    document.querySelectorAll('input').forEach(input => {
        input.setAttribute('autocomplete', 'off'); 
        input.setAttribute('autocorrect', 'off');  
        input.setAttribute('autocapitalize', 'off'); 
        input.setAttribute('spellcheck', 'false'); 
    });

    document.cookie.split(";").forEach(function (cookie) {
        document.cookie = cookie
            .replace(/^ +/, "")
            .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });

    function clearFavicon() {
        let favicons = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]');
        favicons.forEach(favicon => favicon.remove());

        let link = document.createElement('link');
        link.rel = 'icon';
        link.href = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA' +
                    'AAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAX/xw4QkGCaDx4e8R6osKPQQmlj7mJeplqtslRA5ovf6vZGQ9y7w9gX2jVfw5w0g9CAc=';
        document.head.appendChild(link);
    }

    clearFavicon(); 

    
    function searchIncognito() {
        let query = document.getElementById("incognito-search").value.trim();
        if (!query) return;

        if (query.startsWith("http://") || query.startsWith("https://") || query.startsWith("www.")) {
            window.location.replace(query); 
        } else {
            let searchURL = "https://www.google.com/search?q=" + encodeURIComponent(query);
            window.location.replace(searchURL); 
        }
    }
    

    document.getElementById("incognito-search").addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); 
            searchIncognito(); 
        }
    });

    function createParticle() {
        const particle = document.createElement("div");
        particle.classList.add("particle");

        particle.style.left = Math.random() * window.innerWidth + "px";
        particle.style.top = Math.random() * window.innerHeight + "px";
        particle.style.animationDuration = Math.random() * 3 + 2 + "s";

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.style.opacity = "0"; 
            setTimeout(() => particle.remove(), 1000);
        }, 4000);
    }

    setInterval(createParticle, 500);
});

function closeIncognito() {
    window.location.href = "home.html";
}

const voiceSearchBtn = document.getElementById('voice-search-btn');
const searchInput = document.getElementById('search-input');

function startVoiceSearch() {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        
        recognition.continuous = false; 
        recognition.interimResults = false; 
        recognition.lang = 'en-US'; 
        
        recognition.start();

        recognition.onstart = () => {
            voiceSearchBtn.innerText = 'Listening...'; 
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript; 
            searchInput.value = transcript; 
        };

        recognition.onerror = (event) => {
            console.error('Error occurred in recognition: ', event.error);
            voiceSearchBtn.innerText = 'Error'; 
        };

        recognition.onend = () => {
            voiceSearchBtn.innerText = '🎤'; 
        };
    } else {
        alert("Your browser does not support voice search.");
    }
}

