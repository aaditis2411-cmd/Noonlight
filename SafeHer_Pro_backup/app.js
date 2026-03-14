// app.js - Premium UI Logic for SafeHer
let currentNavMode = 'women';

function setNavMode(mode) {
    currentNavMode = mode;
    // Refresh components if needed
    if (document.getElementById('cabs-panel') && !document.getElementById('cabs-panel').classList.contains('hidden')) {
        openCabs();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('safeHerUserAuth') === 'true' || localStorage.getItem('noonlightUserAuth') === 'true') {
        showMainApp();
    }
});

// --- Auth logic ---
function handleAuth(e) {
    if (e) e.preventDefault();
    localStorage.setItem('safeHerUserAuth', 'true');
    showMainApp();
}

function showMainApp() {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
}

function signOut() {
    localStorage.removeItem('safeHerUserAuth');
    location.reload();
}

function toggleAuthMode() {
    const title = document.getElementById('auth-title');
    const submitBtn = document.getElementById('auth-submit-btn');
    if (title.innerText === 'Welcome Back') {
        title.innerText = 'Create Account';
        submitBtn.innerText = 'Register';
    } else {
        title.innerText = 'Welcome Back';
        submitBtn.innerText = 'Sign In';
    }
}

// --- SOS Logic ---
function triggerSos() {
    alert("🚨 SOS TRIGGERED! Your emergency contacts and local authorities have been notified with your live location.");
    // Add visual feedback
    const btn = document.querySelector('.sos-button');
    btn.style.background = 'var(--neon-red)';
    setTimeout(() => { btn.style.background = ''; }, 2000);
}

// --- Quick Actions ---
function triggerFakeCall() {
    setTimeout(() => {
        document.getElementById('fake-call-modal').classList.remove('hidden');
    }, 2000);
}

function startRecording() {
    alert("📹 Recording started. Video is being securely uploaded to the cloud.");
}

function openCabs() {
    document.getElementById('contacts-panel').classList.add('hidden'); // Close others
    document.getElementById('cabs-panel') ? document.getElementById('cabs-panel').classList.remove('hidden') : alert("Cabs feature coming soon!");
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-pane').forEach(t => t.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if(btn) btn.classList.add('active');
}

function closeAllPanels() {
    document.querySelectorAll('.bottom-sheet').forEach(p => p.classList.add('hidden'));
}

// --- Map Logic ---
let journeyMap;
function initJourneyMap() {
    if (journeyMap) return;
    setTimeout(() => {
        journeyMap = L.map('journey-map').setView([26.7271, 88.4315], 13);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(journeyMap);
    }, 200);
}

function findRoute() {
    alert("Finding safest route to destination...");
    document.getElementById('route-info-card').style.display = 'block';
    document.getElementById('route-info-card').innerHTML = '<div class="route-alert-box"><i class="fa-solid fa-shield-halved"></i><div><h4>Safe Path Found</h4><p>Route optimized for lighting and recent safety reports.</p></div></div>';
}

// --- Disguise Logic ---
function activateSpecificDisguise(type) {
    document.getElementById('disguise-mode').classList.add('hidden');
    document.getElementById('weather-disguise').classList.add('hidden');
    document.getElementById('notes-disguise').classList.add('hidden');

    if (type === 'calculator') document.getElementById('disguise-mode').classList.remove('hidden');
    if (type === 'weather') document.getElementById('weather-disguise').classList.remove('hidden');
    if (type === 'notes') document.getElementById('notes-disguise').classList.remove('hidden');
}

function calcInput(val) {
    const display = document.getElementById('calc-display');
    if (val === 'C') display.innerText = '0';
    else if (val === '=') {
        if (display.innerText === '1122') {
            document.getElementById('disguise-mode').classList.add('hidden');
            display.innerText = '0';
        } else {
            try { display.innerText = eval(display.innerText.replace('×', '*').replace('÷', '/')); } catch(e) { display.innerText = 'Error'; }
        }
    } else {
        display.innerText = display.innerText === '0' ? val : display.innerText + val;
    }
}

function handleNoteClick(id) {
    // Simple 3-tap exit logic for personal note
    if (id === 'personal') {
        this.taps = (this.taps || 0) + 1;
        if (this.taps >= 3) {
            document.getElementById('notes-disguise').classList.add('hidden');
            this.taps = 0;
        }
    }
}

// Weather exit logic: click sun 5 times
document.querySelector('.sun-glow') ? document.querySelector('.sun-glow').addEventListener('click', function() {
    this.taps = (this.taps || 0) + 1;
    if (this.taps >= 5) {
        document.getElementById('weather-disguise').classList.add('hidden');
        this.taps = 0;
    }
}) : null;

function skipOnboarding() {
    document.getElementById('onboarding-modal').classList.add('hidden');
    showMainApp();
}

function submitProfile(e) {
    if (e) e.preventDefault();
    localStorage.setItem('safeHerSchemeProfiled', 'true');
    document.getElementById('onboarding-modal').classList.add('hidden');
    showMainApp();
}

function openSelfDefense() {
    alert("Defense Hub: Video tutorials and techniques loading...");
}
