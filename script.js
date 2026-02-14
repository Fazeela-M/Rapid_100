// RAPID-100 Dashboard Logic

const fakeCalls = [
    { id: '1024', priority: 'P1', type: 'Cardiac Arrest', location: '124 Main St, Downtown', time: '00:02:15' },
    { id: '1025', priority: 'P1', type: 'Structure Fire', location: '88 Industrial Pkwy', time: '00:04:30' },
    { id: '1026', priority: 'P2', type: 'Traffic Collision', location: 'Hwy 101 N / Exit 42', time: '00:08:12' },
    { id: '1027', priority: 'P3', type: 'Noise Complaint', location: '4500 University Ave', time: '00:15:00' },
    { id: '1028', priority: 'P2', type: 'Domestic Disturbance', location: '772 Oak Lane', time: '00:01:20' },
    { id: '1029', priority: 'P4', type: 'Cat in Tree', location: '12 Elm St', time: '00:45:10' }
];

function init() {
    updateClock();
    setInterval(updateClock, 1000);
    renderCalls();
    simulateMetrics();
}

/**
 * Updates the top bar clock
 */
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    const dateString = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

    document.getElementById('clock').textContent = timeString;
    document.getElementById('date').textContent = dateString;
}

/**
 * Renders the list of active calls
 */
function renderCalls() {
    const container = document.getElementById('calls-container');
    container.innerHTML = '';

    fakeCalls.forEach(call => {
        const card = document.createElement('div');
        card.className = `call-card ${call.priority.toLowerCase()}`;

        card.innerHTML = `
            <div class="call-priority">
                <span>${call.priority}</span>
            </div>
            <div class="call-details">
                <h3>${call.type}</h3>
                <div class="call-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${call.location}</span>
                    <span><i class="fa-regular fa-clock"></i> ${call.time}</span>
                </div>
            </div>
            <div class="call-actions">
                <button class="btn-resolve" onclick="resolveCall('${call.id}')">Dispatch</button>
                <button class="btn-resolve" style="background:transparent; border:1px solid #555">Details</button>
            </div>
        `;
        container.appendChild(card);
    });
}

/**
 * Simulates resolving a call (removing it from UI)
 */
window.resolveCall = function (id) {
    const index = fakeCalls.findIndex(c => c.id === id);
    if (index > -1) {
        fakeCalls.splice(index, 1);
        renderCalls();

        // Update metric
        const activeCount = document.getElementById('active-calls');
        activeCount.textContent = parseInt(activeCount.textContent) - 1;
    }
}

/**
 * Simulates fluctuating metrics
 */
function simulateMetrics() {
    setInterval(() => {
        // Randomly fluctuate available units
        const unitsEl = document.getElementById('available-units');
        let currentUnits = parseInt(unitsEl.textContent);
        const change = Math.random() > 0.5 ? 1 : -1;
        currentUnits = Math.max(0, Math.min(20, currentUnits + change));
        unitsEl.textContent = currentUnits;
    }, 5000);
}

// Start encryption
document.addEventListener('DOMContentLoaded', init);
