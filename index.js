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



const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const resetBtn = document.getElementById('resetBtn');

const TILE_SIZE = 40;
const COLORS = {
    macaron: '#f39fb6',    // Light Pink
    inspector: '#a61d24',  // Red
    sprinkle: '#d4af37',   // Gold
    wall: '#5d0f13'        // Dark Red/Chocolate
};

// 0: Sprinkle, 1: Wall, 2: Empty
let grid = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,1],
    [1,0,1,0,0,0,1,1,0,1],
    [1,0,1,1,1,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,0,1],
    [1,1,1,0,0,0,0,1,0,1],
    [1,0,0,0,1,1,0,0,0,1],
    [1,0,1,0,0,0,0,1,0,1],
    [1,1,1,1,1,1,1,1,1,1]
];

let score = 0;
let player = { x: 1, y: 1, dir: 'NONE' };
let ghost = { x: 8, y: 7, dir: 'LEFT' };

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Map
    for(let row=0; row<grid.length; row++) {
        for(let col=0; col<grid[row].length; col++) {
            let x = col * TILE_SIZE;
            let y = row * TILE_SIZE;

            if(grid[row][col] === 1) {
                ctx.fillStyle = COLORS.wall;
                ctx.fillRect(x+2, y+2, TILE_SIZE-4, TILE_SIZE-4);
            } else if(grid[row][col] === 0) {
                ctx.fillStyle = COLORS.sprinkle;
                ctx.beginPath();
                ctx.arc(x + 20, y + 20, 4, 0, Math.PI*2);
                ctx.fill();
            }
        }
    }

    // Draw Macaron (Player)
    ctx.fillStyle = COLORS.macaron;
    ctx.beginPath();
    ctx.arc(player.x * TILE_SIZE + 20, player.y * TILE_SIZE + 20, 15, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx.lineTo(player.x * TILE_SIZE + 20, player.y * TILE_SIZE + 20);
    ctx.fill();

    // Draw Health Inspector (Ghost)
    ctx.fillStyle = COLORS.inspector;
    ctx.font = "20px Arial";
    ctx.fillText("👮", ghost.x * TILE_SIZE + 10, ghost.y * TILE_SIZE + 28);

    checkCollision();
}

function movePlayer() {
    let nextX = player.x;
    let nextY = player.y;

    if (player.dir === 'UP') nextY--;
    if (player.dir === 'DOWN') nextY++;
    if (player.dir === 'LEFT') nextX--;
    if (player.dir === 'RIGHT') nextX++;

    if (grid[nextY][nextX] !== 1) {
        player.x = nextX;
        player.y = nextY;
        if (grid[player.y][player.x] === 0) {
            grid[player.y][player.x] = 2;
            score += 10;
            scoreElement.innerText = score;
        }
    }
}

function moveGhost() {
    let dirs = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
    let move = dirs[Math.floor(Math.random() * 4)];
    let gx = ghost.x, gy = ghost.y;

    if (move === 'UP') gy--;
    if (move === 'DOWN') gy++;
    if (move === 'LEFT') gx--;
    if (move === 'RIGHT') gx++;

    if (grid[gy] && grid[gy][gx] !== 1) {
        ghost.x = gx;
        ghost.y = gy;
    }
}

function checkCollision() {
    if (player.x === ghost.x && player.y === ghost.y) {
        alert("The Health Inspector shut you down! Total Sweetness: " + score);
        reset();
    }
}

function reset() {
    player = { x: 1, y: 1, dir: 'NONE' };
    ghost = { x: 8, y: 7, dir: 'LEFT' };
    score = 0;
    scoreElement.innerText = score;
    // Reset pellets
    for(let r=0; r<grid.length; r++) 
        for(let c=0; c<grid[r].length; c++) 
            if(grid[r][c] === 2) grid[r][c] = 0;
}

// Controls
window.addEventListener('keydown', e => {
    if(e.key === 'ArrowUp') player.dir = 'UP';
    if(e.key === 'ArrowDown') player.dir = 'DOWN';
    if(e.key === 'ArrowLeft') player.dir = 'LEFT';
    if(e.key === 'ArrowRight') player.dir = 'RIGHT';
    movePlayer();
    draw();
});

resetBtn.addEventListener('click', () => { reset(); draw(); });

// Move ghost every 400ms
setInterval(() => {
    moveGhost();
    draw();
}, 400);

draw();
function setDirection(newDir) {
    player.dir = newDir;
    
    // We call these immediately to make the game feel responsive
    movePlayer();
    draw();
}

// Update your existing Keyboard listener to use the same function:
window.addEventListener('keydown', e => {
    if(e.key === 'ArrowUp') setDirection('UP');
    if(e.key === 'ArrowDown') setDirection('DOWN');
    if(e.key === 'ArrowLeft') setDirection('LEFT');
    if(e.key === 'ArrowRight') setDirection('RIGHT');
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