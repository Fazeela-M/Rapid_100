// Dashboard Logic & Auth Check

// 1. Immediate Auth Check
(function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Initialization
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Theme Toggle Handler
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.checked = (savedTheme === 'dark');
        themeToggle.addEventListener('change', function () {
            const newTheme = this.checked ? 'dark' : 'light';
            applyTheme(newTheme);
            updateThemePreview(newTheme);
        });
    }

    // 2. Setup User Identity
    const dispId = sessionStorage.getItem('dispatcherId') || 'D-ERR';
    const dispIdDisplay = document.getElementById('disp-id-display');
    if (dispIdDisplay) dispIdDisplay.textContent = dispId;

    // 3. Logout Logic
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.clear();
            window.location.href = 'login.html';
        });
    }

    // 4. Clock
    function updateClock() {
        const now = new Date();
        const clockEl = document.getElementById('clock');
        const dateEl = document.getElementById('date');

        if (clockEl) clockEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
        if (dateEl) dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    }

    // Only start clock interval if elements exist
    if (document.getElementById('clock')) {
        setInterval(updateClock, 1000);
        updateClock();
    }

    // 5. Render Calls
    if (typeof renderCalls === 'function' && document.getElementById('calls-container')) {
        renderCalls();
    }

    // 6. Simulate Metrics
    const unitsEl = document.getElementById('units-val');
    if (unitsEl) {
        setInterval(() => {
            let val = parseInt(unitsEl.innerText);
            val = val + (Math.random() > 0.5 ? 1 : -1);
            if (val > 15) val = 15;
            if (val < 2) val = 2;
            // Determine delta class
            const deltaClass = val < 8 ? 'down' : 'up';
            const deltaSymbol = val < 8 ? '-1' : '+1';

            unitsEl.innerHTML = `${val} <span class="metric-delta delta-${deltaClass}" style="font-size: 1rem;">${deltaSymbol}</span>`;
        }, 4000);
    }

    // 7. Settings Modal Logic
    window.openSettingsModal = function () {
        const modal = document.getElementById('settingsModal');
        if (modal) modal.classList.add('active');
        // Sync toggle with current state for reliability
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (themeToggle) themeToggle.checked = (currentTheme === 'dark');
    };

    window.closeSettingsModal = function () {
        const modal = document.getElementById('settingsModal');
        if (modal) modal.classList.remove('active');
    };

    // Close on outside click (Shared for all modals)
    window.onclick = function (event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    };

    window.saveSettings = function () {
        // Savings are already applied via toggle, but maybe show a toast or just close
        closeSettingsModal();
        alert("Settings saved successfully.");
    }

    // 8. Auto-Generate Ticket on Dispatch
    // Finding the specific dispatch button in the AI Recommendation panel
    const dispatchBtns = document.querySelectorAll('.ai-actions .btn-primary');
    dispatchBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            // Check if it's the dispatch button (text check or adding ID is better, but using text for now)
            if (btn.innerText.includes('Dispatch Now')) {
                // Simulate Dispatch Process
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatching...';
                btn.disabled = true;

                // Wait for mock API
                setTimeout(async () => {
                    btn.innerHTML = 'Dispatch Sent';
                    btn.classList.add('btn-success'); // Assuming class exists or just style
                    btn.style.backgroundColor = 'var(--success)';

                    // Trigger Ticket Generation
                    if (window.generateIncidentTicket) {
                        try {
                            // Mock Call ID and Transcript
                            const callId = '9123';
                            const transcript = "Caller: Help! My father is having chest pain... (Simulated)";
                            await window.generateIncidentTicket(callId, transcript);
                        } catch (e) {
                            console.error("Ticket Generation Failed", e);
                        }
                    }

                    // Reset button after delay
                    setTimeout(() => {
                        btn.innerHTML = 'Dispatch Now';
                        btn.disabled = false;
                        btn.style.backgroundColor = '';
                    }, 5000);

                }, 1000);
            }
        });
    });

    // 9. Sidebar Message Icon -> Ticket View
    const navLinks = document.querySelectorAll('.nav-links .nav-item a');
    if (navLinks[3]) { // 0: Call, 1: List, 2: Bell, 3: Message
        navLinks[3].addEventListener('click', (e) => {
            e.preventDefault();
            // Open the Ticket Inbox
            if (window.openTicketInbox) {
                window.openTicketInbox();
            } else {
                console.warn('tickets.js not loaded or openTicketInbox missing');
            }
        });
    }

    // Modal Outside Click
    window.addEventListener('click', function (event) {
        const modal = document.getElementById('settingsModal');
        if (event.target === modal) {
            closeSettingsModal();
        }
    });

    // ESC key
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeSettingsModal();
        }
    });

    // Bind Settings Icon
    const settingsIcon = document.getElementById('settingsIcon');
    if (settingsIcon) {
        settingsIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openSettingsModal();
        });
    }
});

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('theme-dark');
    } else {
        document.body.classList.remove('theme-dark');
    }
    localStorage.setItem('theme', theme);
}

function updateThemePreview(theme) {
    // Optional: Update preview box content dynamically if needed
}

// Mock Call Data
const calls = [
    { p: 'P1', type: 'Cardiac Arrest', loc: '124 Main St', time: '00:02:15' },
    { p: 'P1', type: 'Structure Fire', loc: '88 Industrial', time: '00:04:30' },
    { p: 'P2', type: 'Traffic Collision', loc: 'Hwy 101 N', time: '00:08:12' },
    { p: 'P2', type: 'Domestic Disturbance', loc: '772 Oak Ln', time: '00:01:20' },
    { p: 'P3', type: 'Noise Complaint', loc: '4500 Univ Ave', time: '00:15:00' },
    { p: 'P4', type: 'Cat in Tree', loc: '12 Elm St', time: '00:45:10' },
];

function renderCalls() {
    const container = document.getElementById('calls-container');
    container.innerHTML = '';

    calls.forEach(c => {
        const div = document.createElement('div');
        div.className = 'call-card';
        div.innerHTML = `
            <div class="priority-strip ${c.p.toLowerCase()}-strip"></div>
            <div class="call-info">
                <h3><span class="priority-badge" style="color: var(--${getColorVar(c.p)})">${c.p}</span> ${c.type}</h3>
                <div class="call-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${c.loc}</span>
                    <span><i class="fa-regular fa-clock"></i> ${c.time}</span>
                </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px; justify-content:center;">
                <button class="btn-danger" style="font-size:0.75rem; padding:4px 8px;">Dispatch</button>
                <button class="btn-outline" style="font-size:0.75rem; padding:4px 8px;">Details</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function getColorVar(p) {
    if (p === 'P1') return 'critical-red';
    if (p === 'P2') return 'warning-orange';
    if (p === 'P3') return 'info-yellow';
    return 'success-green';
}
