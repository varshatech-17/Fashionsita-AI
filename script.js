const chatMessages = document.getElementById('chat-messages');
const textInputWrapper = document.getElementById('text-input-wrapper');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

let currentState = 'OCCASION';
let userData = {
    occasion: '',
    vibe: '',
    color: ''
};

// Fashion Quotes for Left Panel
const fashionQuotes = [
    { text: "Style is a way to say who you are without speaking.", author: "Rachel Zoe" },
    { text: "Fashion is about dreaming and making other people dream.", author: "Donatella Versace" },
    { text: "Elegance is the only beauty that never fades.", author: "Audrey Hepburn" },
    { text: "Fashion is what you buy. Style is what you do with it.", author: "Unknown" },
    { text: "Dress like you're already famous.", author: "Unknown" },
    { text: "Life is too short to wear boring clothes.", author: "Unknown" },
    { text: "Fashion fades, only style remains the same.", author: "Coco Chanel" },
    { text: "In order to be irreplaceable, one must always be different.", author: "Coco Chanel" }
];

// Style Moods for Left Panel
const styleMoods = [
    { emoji: "✨", label: "Classy" },
    { emoji: "🔥", label: "Streetcore" },
    { emoji: "🤍", label: "Minimal" },
    { emoji: "💅", label: "Glam" },
    { emoji: "🌸", label: "Soft Girl" },
    { emoji: "🖤", label: "Edgy" },
    { emoji: "🌟", label: "Luxe" }
];

let quoteIndex = 0;
let moodIndex = 0;

// Rotate fashion quotes every 5 seconds
function rotateQuote() {
    const quoteElement = document.getElementById('fashion-quote');
    const authorElement = document.querySelector('.quote-author');

    if (quoteElement && authorElement) {
        quoteElement.style.opacity = '0';
        authorElement.style.opacity = '0';

        setTimeout(() => {
            quoteIndex = (quoteIndex + 1) % fashionQuotes.length;
            quoteElement.textContent = fashionQuotes[quoteIndex].text;
            authorElement.textContent = `— ${fashionQuotes[quoteIndex].author}`;
            quoteElement.style.opacity = '1';
            authorElement.style.opacity = '1';
        }, 500);
    }
}

// Rotate style mood every 8 seconds
function rotateMood() {
    const moodDisplay = document.getElementById('current-mood');

    if (moodDisplay) {
        moodDisplay.style.opacity = '0';
        moodDisplay.style.transform = 'scale(0.9)';

        setTimeout(() => {
            moodIndex = (moodIndex + 1) % styleMoods.length;
            const mood = styleMoods[moodIndex];
            moodDisplay.innerHTML = `
                <span class="mood-emoji">${mood.emoji}</span>
                <span class="mood-label">${mood.label}</span>
            `;
            moodDisplay.style.opacity = '1';
            moodDisplay.style.transform = 'scale(1)';
        }, 400);
    }
}

// Start rotations
setInterval(rotateQuote, 5000);
setInterval(rotateMood, 8000);

function addMessage(text, isBot = true) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(isBot ? 'bot-message' : 'user-message');
    messageDiv.innerHTML = text;
    chatMessages.appendChild(messageDiv);

    // Auto-scroll page to bottom for page-level scrolling
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            });
        });
    });

    return messageDiv;
}

// NEW: Render options INLINE in the chat flow
function renderOptionsInline(options, isCustomAllowed = true) {
    // Create options container that appears in chat
    const optionsHtml = `
        <div class="inline-options">
            ${options.map(opt => `
                <button class="inline-option-btn" data-value="${opt}">${opt}</button>
            `).join('')}
            ${isCustomAllowed ? `<button class="inline-option-btn" data-value="custom">✍️ Custom</button>` : ''}
        </div>
    `;

    const optionsMsg = addMessage(optionsHtml, true);

    // Add click handlers to all buttons
    const buttons = optionsMsg.querySelectorAll('.inline-option-btn');
    buttons.forEach(btn => {
        btn.onclick = () => {
            const value = btn.getAttribute('data-value');
            if (value === 'custom') {
                showCustomInput();
            } else {
                handleInput(value);
            }
            // Disable all buttons after selection
            buttons.forEach(b => b.disabled = true);
            btn.classList.add('selected');
        };
    });
}

function showCustomInput() {
    const inputHtml = `
        <div class="inline-custom-input">
            <input type="text" id="custom-input" placeholder="Type your choice..." autocomplete="off">
            <button id="custom-send-btn">✓</button>
        </div>
    `;
    const inputMsg = addMessage(inputHtml, true);

    const input = inputMsg.querySelector('#custom-input');
    const sendBtn = inputMsg.querySelector('#custom-send-btn');

    input.focus();

    const submitCustom = () => {
        const val = input.value.trim();
        if (val) {
            handleInput(val);
            inputMsg.remove();
        }
    };

    sendBtn.onclick = submitCustom;
    input.onkeydown = (e) => {
        if (e.key === 'Enter') submitCustom();
    };
}

function handleInput(val) {
    if (!val || !val.trim()) return;

    addMessage(val, false);

    if (currentState === 'OCCASION') {
        userData.occasion = val;
        currentState = 'VIBE';
        setTimeout(askVibe, 700);
    } else if (currentState === 'VIBE') {
        userData.vibe = val;
        currentState = 'COLOR';
        setTimeout(askColor, 700);
    } else if (currentState === 'COLOR') {
        userData.color = val;
        currentState = 'DONE';
        setTimeout(generateOutfits, 700);
    }
}

function askOccasion() {
    addMessage("Hey gorgeous! 💜 What's the vibe today?");
    setTimeout(() => {
        renderOptionsInline(outfitData.occasions);
    }, 300);
}

function askVibe() {
    addMessage("Love it! What kind of energy are we channeling? ✨");
    setTimeout(() => {
        renderOptionsInline(outfitData.vibes);
    }, 300);
}

function askColor() {
    addMessage("Almost there! Any color calling your name? 🎨");
    setTimeout(() => {
        renderOptionsInline(outfitData.colors);
    }, 300);
}

async function generateOutfits() {
    // Enhanced typing indicator
    const typingMsg = addMessage(`
        <div style="display: flex; gap: 10px; align-items: center;">
            <div style="width: 12px; height: 12px; background: var(--neon-blue); border-radius: 50%; animation: pulse 1.4s infinite;"></div>
            <div style="width: 12px; height: 12px; background: var(--neon-pink); border-radius: 50%; animation: pulse 1.4s infinite 0.35s;"></div>
            <div style="width: 12px; height: 12px; background: var(--neon-purple); border-radius: 50%; animation: pulse 1.4s infinite 0.7s;"></div>
            <span style="margin-left: 12px; font-size: 0.92rem; color: var(--text-dim);">✨ Curating your signature look...</span>
        </div>
    `);

    const suggestions = outfitData.outfits.getSuggestions(userData.occasion, userData.vibe, userData.color);

    await new Promise(resolve => setTimeout(resolve, 2500));

    typingMsg.remove();

    addMessage("Here's your premium lookbook! 🔥💎");

    // Staggered card appearance
    for (const [index, outfit] of suggestions.entries()) {
        await new Promise(resolve => setTimeout(resolve, 600));

        const outfitHtml = `
            <div class="outfit-suggestion-card">
                <h3>✨ ${outfit.name}</h3>
                <div class="outfit-details">
                    <p><b>Top</b> → ${outfit.top}</p>
                    <p><b>Bottom</b> → ${outfit.bottom}</p>
                    <p><b>Footwear</b> → ${outfit.footwear}</p>
                    <p><b>Accessories</b> → ${outfit.accessories}</p>
                </div>
                <div style="margin-top: 18px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,0.1);">
                    <p style="font-size: 0.9rem; color: var(--neon-blue); font-style: italic; line-height: 1.6;">
                        💡 <b>Pro Tip:</b> ${outfit.tip}
                    </p>
                </div>
            </div>
        `;
        addMessage(outfitHtml);
    }

    await new Promise(resolve => setTimeout(resolve, 700));
    addMessage("Which one's giving main character energy? 💅✨");

    // Restart button inline
    setTimeout(() => {
        const restartHtml = `
            <div class="inline-options">
                <button class="inline-option-btn restart-btn">🔄 Start Fresh</button>
            </div>
        `;
        const restartMsg = addMessage(restartHtml, true);
        restartMsg.querySelector('.restart-btn').onclick = () => location.reload();
    }, 300);
}

// Initialize
window.onload = () => {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .quote-text, .quote-author {
            transition: opacity 0.5s ease;
        }
        .mood-display {
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes pulse {
            0%, 100% { opacity: 0.4; transform: scale(0.8); }
            50% { opacity: 1; transform: scale(1.3); }
        }
    `;
    document.head.appendChild(style);

    setTimeout(askOccasion, 900);
};
