const LOADING_TIME = 2 *1000;
const preloader = 
document.getElementById("preloader");

setTimeout(()=>{
    preloader.style.display= "none";
}, LOADING_TIME)

function searchFunction() {
    let input = document.getElementById('siteSearch').value.toLowerCase();
    

    let items = document.querySelectorAll('.product-card, p, h1, h2');

    items.forEach(item => {

        if (item.innerText.toLowerCase().includes(input)) {
            item.style.display = ""; // Show it
            item.style.backgroundColor = "rgba(237, 90, 112, 0.1)"; 
        } else {
            if (input !== "") {
                item.style.display = "none"; 
            } else {
                item.style.display = ""; 
                item.style.backgroundColor = ""; 
            }
        }
    });
}

window.addEventListener('scroll', function() {
    const scrollValue = window.scrollY;
    const ribbon1 = document.querySelector('.light-pink-ribbon');
    const ribbon2 = document.querySelector('.cream-ribbon');
    
    // Ribbon 1 slides slightly left
    ribbon1.style.transform = `translateX(${scrollValue * 0.05}px)`;
    
    // Ribbon 2 slides slightly right
    ribbon2.style.transform = `translateX(-${scrollValue * 0.05}px)`;
});

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll('.glass-link');
    
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach((link, index) => {
                    setTimeout(() => {
                        link.style.opacity = "1";
                        link.style.transform = "translateY(0)";
                    }, index * 150); // Staggered entrance
                });
            }
        });
    }, observerOptions);

    // Set initial state for animation
    links.forEach(link => {
        link.style.opacity = "0";
        link.style.transform = "translateY(20px)";
        link.style.transition = "all 0.5s ease-out";
    });

    observer.observe(document.querySelector('.contact-card-wrapper'));
});








// 1. CONFIGURATION - Put your key between the quotes
const API_KEY = "AIzaSyChhKZFpZv8ZPZAgB4ync3QTdm43Prmw-o"; 

// 2. ELEMENT SELECTORS
const mascotImg = document.getElementById('mascot-img');
const speechBubble = document.getElementById('speech-bubble');
const chatWindow = document.getElementById('chat-window');
const chatLogs = document.getElementById('chat-logs');
const userInput = document.getElementById('user-input');

// 3. ANIMATION LOGIC
function triggerWave() {
    // Remove classes to reset animation
    mascotImg.classList.remove('mascot-idle', 'mascot-wave');
    
    // Force a reflow (this makes the animation restart)
    void mascotImg.offsetWidth; 
    
    mascotImg.classList.add('mascot-wave');
    
    // After 1.5 seconds, go back to floating (idle)
    setTimeout(() => {
        mascotImg.classList.remove('mascot-wave');
        mascotImg.classList.add('mascot-idle');
    }, 1500);
}

function updateSpeech(text) {
    speechBubble.innerText = text;
}

// 4. OPEN/CLOSE CHAT
function toggleChat() {
    const isVisible = (chatWindow.style.display === 'flex');
    
    if (isVisible) {
        chatWindow.style.display = 'none';
    } else {
        chatWindow.style.display = 'flex';
        updateSpeech("Yay! You clicked me! 🍰");
        triggerWave();
    }
}

// 5. THE AI BRAIN (The "Fetch" Request)
async function sendMessage() {
    const message = userInput.value.trim();
    
    // Don't send empty messages
    if (!message) return;

    // Display user message in chat
    appendMessage('user', message);
    userInput.value = '';
    updateSpeech("Let me think... 🤔");

    try {
        // We use the 'v1beta' endpoint which is most reliable for Gemini Flash
        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: "You are a cute, helpful pink cake mascot. Keep your answer under 20 words. Answer this: " + message
                    }]
                }]
            })
        });

        const data = await response.json();

        // CHECK FOR ERRORS IN THE RESPONSE
        if (data.error) {
            console.error("API Error:", data.error.message);
            appendMessage('bot', "Error: " + data.error.message);
            updateSpeech("Oh no! Check console.");
            return;
        }

        // EXTRACT THE TEXT SAFELY
        if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts) {
            const aiText = data.candidates[0].content.parts[0].text;
            appendMessage('bot', aiText);
            updateSpeech("Sweet! ✨");
            triggerWave();
        } else {
            throw new Error("Invalid response format");
        }

    } catch (error) {
        console.error("Fetch Error:", error);
        appendMessage('bot', "I can't reach my brain! Check your API key or internet.");
        updateSpeech("Oops! 😵‍💫");
    }
}

// 6. UI HELPERS
function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
    msgDiv.innerText = text;
    chatLogs.appendChild(msgDiv);
    
    // Scroll to the bottom so you see the newest message
    chatLogs.scrollTop = chatLogs.scrollHeight;
}

// Allow "Enter" key to send messages
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});


const stickers = document.querySelectorAll('.social-sticker');

stickers.forEach(sticker => {
    sticker.addEventListener('mousemove', (e) => {
        const rect = sticker.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        sticker.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    sticker.addEventListener('mouseleave', () => {
        sticker.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
});


