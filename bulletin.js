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
            item.style.backgroundColor = "rgba(220, 35, 63, 0.57)"; 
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


const calendarDays = document.getElementById('calendarDays');
const monthName = document.getElementById('monthName');
const yearName = document.getElementById('yearName');
const modal = document.getElementById('eventModal');

let currentMonth = 3; // April 2026
let currentYear = 2026;

function renderCalendar(month, year) {
    calendarDays.innerHTML = '';
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthName.innerText = months[month];
    yearName.innerText = year;

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let x = 0; x < firstDay; x++) {
        const gap = document.createElement('div');
        gap.classList.add('day-cell');
        gap.style.background = "#fafafa";
        calendarDays.appendChild(gap);
    }

    for (let d = 1; d <= totalDays; d++) {
        const cell = document.createElement('div');
        cell.classList.add('day-cell', `c-${(d % 4) + 1}`);
        cell.innerHTML = `<span class="date-number">${d}</span>`;

        const dateObj = new Date(year, month, d);
        setEvents(cell, dateObj, d, totalDays);

        cell.onclick = () => {
            if (cell.dataset.title) {
                document.getElementById('modalTitle').innerText = cell.dataset.title;
                document.getElementById('modalDesc').innerText = cell.dataset.desc;
                
                // FIX: Added a unique seed using date, month, and year 
                // to ensure a different image for every single event cell.
                const uniqueSeed = `${year}${month}${d}`;
                const imgUrl = `https://picsum.photos/seed/${uniqueSeed}/600/500`;
                
                document.getElementById('modalImage').innerHTML = `<img src="${imgUrl}" alt="bakery-treat">`;
                
                // Add a small random tilt to the card for that scrapbook look
                const tilt = (Math.random() * 4 - 2).toFixed(2);
                document.querySelector('.scrapbook-card').style.transform = `rotate(${tilt}deg)`;
                
                modal.style.display = 'flex';
            }
        };
        calendarDays.appendChild(cell);
    }
}

function setEvents(cell, date, day, last) {
    const dow = date.getDay();
    const wk = Math.ceil(day / 7);

    if (dow === 2 && (wk === 2 || wk === 4)) {
        cell.innerHTML += `<small style="color:var(--red)"><b> Cake Sale</b></small>`;
        cell.dataset.title = "Cake Discount Day";
        cell.dataset.desc = "Sweeten your Tuesday with 15% off all slices!";
    } else if (dow === 5 && (wk === 1 || wk === 3)) {
        cell.innerHTML += `<small style="color:var(--red)"><b> Donut Day</b></small>`;
        cell.dataset.title = "Donut Friday";
        cell.dataset.desc = "Today's special: Hand-dipped artisan donuts.";
    } else if (dow === 6) {
        cell.innerHTML += `<small style="color:var(--red)"><b> New Item</b></small>`;
        cell.dataset.title = "Weekend Special";
        cell.dataset.desc = "Try our latest experimental pastry, fresh out of the oven!";
    }

    if (day === last) {
        cell.innerHTML += `<br><small style="color:var(--red)"><b> Society Meet</b></small>`;
        cell.dataset.title = "Monthly Gathering";
        cell.dataset.desc = "Meet the bakers and fellow pastry lovers at 6 PM!";
    }
}

// Navigation Controls
document.getElementById('prevMonth').onclick = () => { currentMonth--; if(currentMonth < 0){ currentMonth=11; currentYear--; } renderCalendar(currentMonth, currentYear); };
document.getElementById('nextMonth').onclick = () => { currentMonth++; if(currentMonth > 11){ currentMonth=0; currentYear++; } renderCalendar(currentMonth, currentYear); };

// Modal Close Controls
document.querySelector('.close-modal').onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if(e.target == modal) modal.style.display = 'none'; };

// Initial Load
renderCalendar(currentMonth, currentYear);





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



const postBtn = document.getElementById('postComment');
const userNameInput = document.getElementById('userName');
const commentTextInput = document.getElementById('commentText');
const commentsList = document.getElementById('commentsList');

postBtn.onclick = function() {
    const name = userNameInput.value.trim();
    const text = commentTextInput.value.trim();

    if (name === "" || text === "") return;

    const note = document.createElement('div');
    
    // Pick a random visual style for the "paper"
    const styleNum = Math.floor(Math.random() * 3) + 1;
    note.className = `note-item style-${styleNum}`;
    
    // Pick a random rotation so it looks pinned by hand
    const rotation = (Math.random() * 10 - 5).toFixed(2);
    note.style.transform = `rotate(${rotation}deg)`;

    // Unique Cake Image for the note
    const cakeId = Math.floor(Math.random() * 1000);
    const cakeImg = `https://picsum.photos/seed/cake${cakeId}/100/100`;

    note.innerHTML = `
        <h4>${name}</h4>
        <p>"${text}"</p>
        <img class="cake-avatar" src="${cakeImg}" alt="cake-sticker">
    `;

    // Interaction: Hovering straightens the note
    note.onmouseenter = () => note.style.transform = `rotate(0deg) scale(1.1)`;
    note.onmouseleave = () => note.style.transform = `rotate(${rotation}deg) scale(1)`;

    commentsList.prepend(note);

    // Clear inputs
    userNameInput.value = "";
    commentTextInput.value = "";
};

// Initial welcome notes
window.onload = () => {
    const welcome = [
        { n: "Crème Society", t: "Welcome to our kitchen wall! Leave a note for your fellow pastry lovers." },
        { n: "Honey-Bee", t: "The strawberry shortcake was to die for today! 🍓" }
    ];
    welcome.forEach(w => {
        userNameInput.value = w.n;
        commentTextInput.value = w.t;
        postBtn.click();
    });
};