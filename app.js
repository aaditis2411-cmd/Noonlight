// SafeHer - Premium Safety Hub Logic
let currentNavMode = 'women';

document.addEventListener('DOMContentLoaded', () => {
    // Check for existing session
    const isAuth = localStorage.getItem('safeHerUserAuth') === 'true';
    if (isAuth) {
        showMainApp();
    }
});

function handleAuth(e) {
    if (e) e.preventDefault();
    localStorage.setItem('safeHerUserAuth', 'true');
    showMainApp();
}

function showMainApp() {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    // Initialize defaults
    currentNavMode = 'women';
}

function signOut() {
    localStorage.removeItem('safeHerUserAuth');
    location.reload();
}

function setNavMode(mode) {
    currentNavMode = mode;
    console.log("Navigation Mode switched to: " + mode);
}

// --- Dashboard Features ---
function triggerSos() {
    const confirmSOS = confirm("🚨 ACTIVATE SOS?\n\nThis will instantly notify emergency contacts and local authorities with your live GPS location.");
    if (confirmSOS) {
        alert("🚨 SOS ACTIVE! Response teams are tracking your coordinates. Stay calm, help is on the way.");
    }
}

function triggerFakeCall() {
    alert("📞 Fake Call scheduling. Your phone will ring in 5 seconds.");
    setTimeout(() => {
        document.getElementById('fake-call-modal').classList.remove('hidden');
    }, 5000);
}

function startRecording() {
    alert("📹 Surveillance Mode Active. Audio and video are being streamed to your secure cloud backup.");
}

function openCabs() {
    document.getElementById('cabs-modal').classList.remove('hidden');
}

function bookingAction(type) {
    alert("🚖 Searching for " + type + "...\nMatching with verified female drivers nearby for maximum safety.");
    setTimeout(() => {
        alert("✅ " + type + " Confirmed!\nDriver: Priya Sharma (Female Partner)\nRating: 4.9/5\nArriving in 3 mins.");
        closeModal('cabs-modal');
    }, 2000);
}

function openSelfDefense() {
    alert("🥋 Defense Hub: Loading quick-access defense tutorials and technique drills...");
}

function switchTab(tabId, btn) {
    console.log("Switching to tab: " + tabId);
    // Hide all tabs
    document.querySelectorAll('.tab-pane').forEach(tab => {
        tab.classList.remove('active');
        tab.style.display = 'none'; // Absolute force
    });
    
    // Show selected
    const target = document.getElementById(tabId);
    if (target) {
        target.classList.add('active');
        target.style.display = 'flex';
    }
    
    // Update Nav
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    if (btn) btn.classList.add('active');

    // Handle map resizing
    if (tabId === 'journey-tab') {
        initJourneyMap();
    }
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

// --- Map Logic ---
let journeyMap;
function initJourneyMap() {
    if (journeyMap) {
        setTimeout(() => {
            journeyMap.invalidateSize();
        }, 300);
        return;
    }
    
    setTimeout(() => {
        const mapContainer = document.getElementById('journey-map');
        if (!mapContainer) return;

        journeyMap = L.map('journey-map', {
            zoomControl: false
        }).setView([28.6139, 77.2090], 13); // Default to Delhi for demo

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(journeyMap);

        L.control.zoom({ position: 'bottomright' }).addTo(journeyMap);
    }, 400);
}

let primaryRoute, altRoute;

function findRoute() {
    const dest = document.getElementById('route-end').value;
    if (!dest) {
        alert("Please enter a secure destination.");
        return;
    }
    
    // Mock Route Data
    const startPoint = [28.6139, 77.2090];
    const endPoint = [28.6448, 77.2167];
    
    if (primaryRoute) journeyMap.removeLayer(primaryRoute);
    if (altRoute) journeyMap.removeLayer(altRoute);

    primaryRoute = L.polyline([startPoint, [28.625, 77.210], [28.635, 77.215], endPoint], {
        color: 'var(--accent-green)',
        weight: 6,
        opacity: 0.8
    }).addTo(journeyMap);

    journeyMap.fitBounds(primaryRoute.getBounds(), { padding: [50, 50] });
    
    document.getElementById('route-info-overlay').classList.remove('hidden');
    document.getElementById('alt-route-btn').classList.remove('hidden');
    
    alert("🛡️ Safest route found. Avoiding areas with low lighting levels.");
}

function findAlternateRoute() {
    const startPoint = [28.6139, 77.2090];
    const endPoint = [28.6448, 77.2167];

    if (altRoute) journeyMap.removeLayer(altRoute);

    altRoute = L.polyline([startPoint, [28.620, 77.225], [28.640, 77.230], endPoint], {
        color: 'var(--primary)',
        weight: 4,
        opacity: 0.6,
        dashArray: '10, 10'
    }).addTo(journeyMap);

    alert("🔄 Alternate route mapped. Optimized for travel speed while maintaining safety protocols.");
}

// --- Disguise Features ---
function activateSpecificDisguise(type) {
    if (type === 'calculator') {
        document.getElementById('calculator-overlay').classList.remove('hidden');
    } else {
        alert(type.charAt(0).toUpperCase() + type.slice(1) + " Overlay: Disguise mode activated for discreet usage.");
    }
}

function calcInput(val) {
    const display = document.getElementById('calc-display');
    if (val === 'C') {
        display.innerText = '0';
    } else if (val === '=') {
        if (display.innerText === '911') { // Example PIN
            document.getElementById('calculator-overlay').classList.add('hidden');
            display.innerText = '0';
        } else {
            try {
                display.innerText = eval(display.innerText.replace('×', '*').replace('÷', '/'));
            } catch (e) {
                display.innerText = 'Error';
            }
        }
    } else {
        display.innerText = display.innerText === '0' ? val : display.innerText + val;
    }
}
