// ===== GLOBAL VARIABLES =====
const DAY_PASSWORDS = {
    rose: "White_Rose",
    propose: "Always_Yes", 
    chocolate: "GolGappi",
    teddy: "BhaLUuu",
    promise: "Forever",
    hug: "Deep_Hugs",
    kiss: "Neck_Kiss",
    valentine: "Always_You"
};

const DAY_TITLES = {
    rose: "🌹 Rose Day",
    propose: "💍 Propose Day",
    chocolate: "🍫 Chocolate Day",
    teddy: "🧸 Teddy Day",
    promise: "🤝 Promise Day",
    hug: "🤗 Hug Day",
    kiss: "💋 Kiss Day",
    valentine: "💘 Valentine's Day"
};

const DAY_NOTES_COUNT = {
    rose: 4,
    propose: 4,
    chocolate: 3,
    teddy: 3,
    promise: 4,
    hug: 3,
    kiss: 4,
    valentine: 4
};

let currentDay = "";

// ===== MAIN ENTRY FUNCTIONS =====
function checkMainPassword() {
    const password = document.getElementById('mainPassword').value;
    const errorElement = document.getElementById('mainError');
    
    if (password.toLowerCase() === "Moottii") {
        errorElement.textContent = "";
        errorElement.style.color = "#4CAF50";
        errorElement.innerHTML = '❤️ Welcome, my love! ❤️';
        
        // Success animation
        const inputContainer = document.querySelector('.password-input-romantic');
        if (inputContainer) {
            inputContainer.classList.add('success');
        }
        
        // Redirect to calendar page
        setTimeout(() => {
            window.location.href = "calendar.html";
        }, 1500);
    } else {
        errorElement.textContent = "That's not our special word. Try again, my love.";
        errorElement.style.color = "#ff4081";
        
        // Shake animation
        const input = document.getElementById('mainPassword');
        input.classList.add('shake');
        setTimeout(() => {
            input.classList.remove('shake');
        }, 500);
        
        // Clear input
        input.value = "";
        input.focus();
    }
}

// ===== CALENDAR FUNCTIONS =====
function openDayPassword(day) {
    currentDay = day;
    const modal = document.getElementById('passwordModal');
    const title = document.getElementById('modalDayTitle');
    
    // Update modal content
    title.textContent = DAY_TITLES[day];
    
    // Clear previous input and error
    document.getElementById('dayPassword').value = "";
    document.getElementById('dayError').textContent = "";
    
    // Show modal with animation
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.style.opacity = '1';
        document.getElementById('dayPassword').focus();
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('passwordModal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

function checkDayPassword() {
    const password = document.getElementById('dayPassword').value;
    const errorElement = document.getElementById('dayError');
    
    if (password === DAY_PASSWORDS[currentDay]) {
        errorElement.style.color = "#4CAF50";
        errorElement.innerHTML = '❤️ Correct! Opening your letter...';
        
        // Success animation
        const keyAnimation = document.querySelector('.key-animation');
        if (keyAnimation) {
            keyAnimation.classList.add('success');
        }
        
        // Redirect to the corresponding day page
        setTimeout(() => {
            window.location.href = `${currentDay}-day.html`;
        }, 1500);
    } else {
        errorElement.style.color = "#ff4081";
        errorElement.textContent = "Not quite right, my love. Try again.";
        
        // Shake animation
        const input = document.getElementById('dayPassword');
        input.classList.add('shake');
        setTimeout(() => {
            input.classList.remove('shake');
        }, 500);
        
        // Clear input
        input.value = "";
        input.focus();
    }
}

// ===== PROGRESS TRACKING FUNCTIONS =====
function loadProgress() {
    const collected = JSON.parse(localStorage.getItem('collectedHearts') || '[]');
    const count = collected.length;
    
    // Update global progress
    const collectedCountElement = document.getElementById('collectedCount');
    if (collectedCountElement) {
        collectedCountElement.textContent = count;
    }
    
    const globalProgressFill = document.getElementById('globalProgressFill');
    if (globalProgressFill) {
        globalProgressFill.style.width = `${(count/8)*100}%`;
    }
    
    // Update each heart in progress display
    collected.forEach(day => {
        const heart = document.querySelector(`.progress-heart[data-day="${day}"]`);
        if (heart) {
            heart.classList.add('collected');
        }
        
        const miniHeart = document.querySelector(`.progress-heart-mini[data-day="${day}"]`);
        if (miniHeart) {
            miniHeart.classList.add('collected');
        }
    });
    
    // Update each day's progress
    Object.keys(DAY_NOTES_COUNT).forEach(day => {
        const savedNotes = localStorage.getItem(`${day}Notes`);
        const notesArray = savedNotes ? JSON.parse(savedNotes) : [];
        const notesFound = notesArray.length;
        const totalNotes = DAY_NOTES_COUNT[day];
        
        // Update progress text
        const progressElement = document.getElementById(`${day}-progress`);
        if (progressElement) {
            progressElement.textContent = `Notes: ${notesFound}/${totalNotes}`;
            if (notesFound === totalNotes) {
                progressElement.style.color = '#4CAF50';
                progressElement.style.fontWeight = 'bold';
            }
        }
        
        // Show completion checkmark
        const completedElement = document.getElementById(`${day}-completed`);
        if (completedElement && localStorage.getItem(`${day}Completed`) === 'true') {
            completedElement.innerHTML = '✅';
        }
    });
    
    // Check for hidden letter unlocks
    checkUnlocks();
    
    return collected;
}

function checkUnlocks() {
    const collected = JSON.parse(localStorage.getItem('collectedHearts') || '[]');
    const count = collected.length;
    const hiddenLettersBtn = document.getElementById('hiddenLettersBtn');
    
    if (hiddenLettersBtn) {
        if (count >= 4) {
            hiddenLettersBtn.style.display = 'flex';
            if (count === 8) {
                hiddenLettersBtn.innerHTML = '<span class="btn-icon">📜</span> Both Secret Letters Unlocked!';
            } else {
                hiddenLettersBtn.innerHTML = '<span class="btn-icon">📜</span> Secret Letter #1 Unlocked!';
            }
        }
    }
}

function goToHiddenLetters() {
    const collected = JSON.parse(localStorage.getItem('collectedHearts') || '[]');
    const count = collected.length;
    
    if (count >= 4 && count < 8) {
        window.location.href = 'hidden-letter1.html';
    } else if (count === 8) {
        window.location.href = 'hidden-letter2.html';
    }
}

// ===== LOVE NOTES FUNCTIONS =====
function getCurrentDay() {
    // Extract day from current page
    const path = window.location.pathname;
    if (path.includes('rose-day')) return 'rose';
    if (path.includes('propose-day')) return 'propose';
    if (path.includes('chocolate-day')) return 'chocolate';
    if (path.includes('teddy-day')) return 'teddy';
    if (path.includes('promise-day')) return 'promise';
    if (path.includes('hug-day')) return 'hug';
    if (path.includes('kiss-day')) return 'kiss';
    if (path.includes('valentines-day')) return 'valentine';
    return null;
}

function openLoveNote(noteId) {
    const modal = document.getElementById(noteId);
    if (!modal) return;
    
    const day = getCurrentDay();
    if (!day) return;
    
    // Mark as found
    const storageKey = `${day}Notes`;
    let foundNotes = new Set();
    const savedNotes = localStorage.getItem(storageKey);
    if (savedNotes) {
        foundNotes = new Set(JSON.parse(savedNotes));
    }
    
    if (!foundNotes.has(noteId)) {
        foundNotes.add(noteId);
        
        // Save to localStorage
        localStorage.setItem(storageKey, JSON.stringify(Array.from(foundNotes)));
        
        // Animate the trigger
        const trigger = document.querySelector(`[onclick="openLoveNote('${noteId}')"]`);
        if (trigger) {
            trigger.classList.add('note-found');
            setTimeout(() => trigger.classList.remove('note-found'), 800);
        }
        
        // Update progress
        updateLetterProgress(day);
        
        // Check if all notes found
        if (foundNotes.size === DAY_NOTES_COUNT[day]) {
            showHiddenLetterAccess();
        }
    }
    
    // Show modal
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeLoveNote(noteId) {
    const modal = document.getElementById(noteId);
    if (!modal) return;
    
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

function updateLetterProgress(day) {
    const savedNotes = localStorage.getItem(`${day}Notes`);
    const notesArray = savedNotes ? JSON.parse(savedNotes) : [];
    const notesFound = notesArray.length;
    const totalNotes = DAY_NOTES_COUNT[day];
    const percentage = totalNotes > 0 ? (notesFound / totalNotes) * 100 : 0;
    
    // Update counter
    const counter = document.getElementById('notesCount');
    if (counter) {
        counter.textContent = notesFound;
    }
    
    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
}

function showHiddenLetterAccess() {
    const accessDiv = document.getElementById('hiddenLetterAccess');
    if (accessDiv) {
        accessDiv.style.display = 'block';
        accessDiv.style.animation = 'fadeIn 0.8s ease';
    }
}

// ===== HEART COLLECTION FUNCTIONS =====
function collectHeartPiece() {
    const day = getCurrentDay();
    if (!day) return;
    
    // Create animated heart
    const heart = document.createElement('div');
    heart.className = 'heart-piece-animated';
    heart.innerHTML = '💖';
    heart.style.fontSize = '2.5em';
    
    // Start position (from collection button)
    const button = document.querySelector('[onclick="collectHeartPiece()"]');
    if (!button) return;
    
    const buttonRect = button.getBoundingClientRect();
    heart.style.left = (buttonRect.left + buttonRect.width/2) + 'px';
    heart.style.top = (buttonRect.top + buttonRect.height/2) + 'px';
    
    document.body.appendChild(heart);
    
    // Animate to target
    setTimeout(() => {
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%) scale(2)';
        heart.style.opacity = '0.5';
    }, 50);
    
    // After animation completes
    setTimeout(() => {
        // Remove animated heart
        heart.remove();
        
        // Save to localStorage
        saveHeartCollection(day);
        
        // Show collection message
        showCollectionMessage(day);
        
        // Create confetti
        createConfetti();
        
        // Update button
        button.innerHTML = '<span class="btn-icon">✅</span> Collected!';
        button.disabled = true;
        button.style.opacity = '0.7';
        
        // Update calendar progress
        setTimeout(() => {
            if (window.location.pathname.includes('calendar.html')) {
                loadProgress();
            }
        }, 100);
        
    }, 850);
}

function saveHeartCollection(day) {
    let collected = JSON.parse(localStorage.getItem('collectedHearts') || '[]');
    if (!collected.includes(day)) {
        collected.push(day);
        localStorage.setItem('collectedHearts', JSON.stringify(collected));
    }
    localStorage.setItem(`${day}Completed`, 'true');
}

function showCollectionMessage(day) {
    const dayNames = {
        rose: "Rose Day",
        propose: "Propose Day",
        chocolate: "Chocolate Day",
        teddy: "Teddy Day",
        promise: "Promise Day",
        hug: "Hug Day",
        kiss: "Kiss Day",
        valentine: "Valentine's Day"
    };
    
    const message = document.getElementById('collectionMessage');
    if (message) {
        message.querySelector('h3').textContent = `${dayNames[day]} Heart Collected!`;
        message.style.display = 'block';
        
        setTimeout(() => {
            message.style.display = 'none';
        }, 2000);
    }
}

function createConfetti() {
    const container = document.getElementById('confetti');
    if (!container) return;
    
    container.innerHTML = '';
    container.style.display = 'block';
    
    const colors = ['#ff4081', '#e91e63', '#ff80ab', '#c2185b'];
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.top = '-10px';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        container.appendChild(piece);
        
        // Animate
        setTimeout(() => {
            piece.style.transition = 'all ' + (Math.random() * 1 + 0.5) + 's ease-out';
            piece.style.opacity = '1';
            piece.style.transform = `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`;
        }, 10);
    }
    
    setTimeout(() => {
        container.style.display = 'none';
        container.innerHTML = '';
    }, 1500);
}

// ===== INITIALIZATION FUNCTIONS =====
function initializeLetterPage() {
    const day = getCurrentDay();
    if (!day) return;
    
    // Load found notes and update progress
    updateLetterProgress(day);
    
    // Check if already completed
    if (localStorage.getItem(`${day}Completed`) === 'true') {
        const button = document.querySelector('[onclick="collectHeartPiece()"]');
        if (button) {
            button.innerHTML = '<span class="btn-icon">✅</span> Collected!';
            button.disabled = true;
            button.style.opacity = '0.7';
        }
        showHiddenLetterAccess();
    }
    
    // Add mobile touch optimizations
    if ('ontouchstart' in window) {
        // Increase tap targets for mobile
        document.querySelectorAll('.love-note-trigger').forEach(trigger => {
            trigger.style.width = '50px';
            trigger.style.height = '50px';
        });
        
        // Add touch feedback
        document.querySelectorAll('.message-bubble').forEach(bubble => {
            bubble.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            bubble.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }
    
    // Close modals when clicking outside
    document.querySelectorAll('.love-note-modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                const noteId = this.id;
                closeLoveNote(noteId);
            }
        });
    });
    
    // Add enter key support for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.love-note-modal').forEach(modal => {
                if (modal.style.display === 'flex') {
                    const noteId = modal.id;
                    closeLoveNote(noteId);
                }
            });
        }
    });
}

// ===== EVENT LISTENERS =====
// Close modal when clicking outside
if (typeof window !== 'undefined') {
    window.onclick = function(event) {
        const modal = document.getElementById('passwordModal');
        if (modal && event.target === modal) {
            closeModal();
        }
    };
    
    // Initialize calendar on load
    if (window.location.pathname.includes('calendar.html') || 
        window.location.pathname.endsWith('/') || 
        window.location.pathname.endsWith('index.html')) {
        document.addEventListener('DOMContentLoaded', loadProgress);
    }
    
    // Initialize letter page on load
    if (window.location.pathname.includes('-day.html')) {
        document.addEventListener('DOMContentLoaded', initializeLetterPage);
    }
    
    // Print optimization
    window.onbeforeprint = function() {
        document.body.classList.add('print-mode');
    };
    
    window.onafterprint = function() {
        document.body.classList.remove('print-mode');
    };
}

// ===== HELPER FUNCTIONS =====
function showCelebration() {
    const container = document.getElementById('celebration');
    if (!container) return;
    
    container.style.display = 'block';
    
    // Create celebration hearts
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'celebration-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        container.appendChild(heart);
    }
    
    // Hide after animation
    setTimeout(() => {
        container.style.display = 'none';
        container.innerHTML = '';
    }, 2000);
}

// ===== ENTER KEY SUPPORT =====
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        // Main password input
        const mainPasswordInput = document.getElementById('mainPassword');
        if (mainPasswordInput && mainPasswordInput === document.activeElement) {
            checkMainPassword();
        }
        
        // Day password input
        const dayPasswordInput = document.getElementById('dayPassword');
        if (dayPasswordInput && dayPasswordInput === document.activeElement) {
            checkDayPassword();
        }
    }
});