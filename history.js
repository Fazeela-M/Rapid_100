
// Call Queue History Logic

document.addEventListener('DOMContentLoaded', () => {
    // Shared Initialization (Theme, User, etc)
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('theme-dark');
    }
    const dispIdEl = document.getElementById('disp-id-display');
    if (dispIdEl) {
        dispIdEl.textContent = sessionStorage.getItem('dispatcherId') || 'D-ERR';
    }

    // Initialize History
    updateStats();
    loadCallHistory();
    setupEventListeners();
});

function updateStats() {
    // Calculate Stats
    const total = allCalls.length;
    const helpSent = allCalls.filter(c => c.status === 'help_sent').length;
    const active = allCalls.filter(c => c.status === 'in_progress').length;

    // Update DOM
    const totalEl = document.getElementById('stats-total');
    if (totalEl) totalEl.textContent = total;

    const helpEl = document.getElementById('stats-help');
    if (helpEl) helpEl.textContent = helpSent;

    const activeEl = document.getElementById('stats-active');
    if (activeEl) activeEl.textContent = active;

    // Update Pagination Text
    const paginationInfo = document.querySelector('.pagination-info');
    if (paginationInfo) {
        paginationInfo.textContent = `Showing 1-${Math.min(20, total)} of ${total} calls`;
    }
}

// Mock Data
const allCalls = [
    {
        id: '9123',
        priority: 'P1',
        incident: 'Cardiac Arrest',
        location: '124 Main St, Downtown',
        timestamp: 'Feb 13, 22:15',
        duration: '00:02:15',
        status: 'help_sent',
        dispatcher: 'D-429',
        units: 'Fire Dept + Ambulance A-204',
        responseTime: '4m 12s',
        arrivalTime: '22:19',
        transcript: [
            { time: '00:00', speaker: 'Dispatcher', text: '911, what\'s your emergency?' },
            { time: '00:02', speaker: 'Caller', text: 'My father... he\'s having chest pain and can\'t breathe!' },
            { time: '00:05', speaker: 'Dispatcher', text: 'Okay, I\'m sending help right now. What\'s your address?' },
            { time: '00:08', speaker: 'Caller', text: '124 Main Street, apartment 3B' },
            { time: '00:12', speaker: 'Dispatcher', text: 'Help is on the way. Is he conscious?' },
            { time: '00:14', speaker: 'Caller', text: 'Yes, but he\'s sweating a lot' },
            { time: '00:15', type: 'system', text: '>> AI Detected: CARDIAC EMERGENCY (98%)' },
            { time: '00:15', type: 'system', text: '>> Auto-dispatched: EMS Unit A-204' },
            { time: '00:18', speaker: 'Dispatcher', text: 'Stay with me. Keep him calm and sitting up.' }
        ]
    },
    {
        id: '9122',
        priority: 'P2',
        incident: 'Traffic Accident',
        location: 'Highway 401, Exit 25',
        timestamp: 'Feb 13, 21:45',
        duration: '00:05:30',
        status: 'help_sent',
        dispatcher: 'D-429',
        units: 'Police + Tow Truck',
        responseTime: '8m 05s',
        arrivalTime: '21:53',
        transcript: []
    },
    {
        id: '9121',
        priority: 'P3',
        incident: 'Noise Complaint',
        location: '45 Maple Ave',
        timestamp: 'Feb 13, 21:10',
        duration: '00:01:45',
        status: 'no_dispatch',
        dispatcher: 'D-429',
        reason: 'Resolved - Neighbor agreed to turn down music',
        transcript: []
    },
    {
        id: '9120',
        priority: 'P1',
        incident: 'Structure Fire',
        location: '88 Industrial Park',
        timestamp: 'Feb 13, 20:30',
        duration: '00:12:00',
        status: 'in_progress',
        dispatcher: 'D-305',
        units: 'Fire Units F-101, F-102, F-105',
        responseTime: '3m 20s',
        transcript: []
    },
    {
        id: '9119',
        priority: 'P4',
        incident: 'Lost Pet',
        location: 'Central Park',
        timestamp: 'Feb 13, 19:15',
        duration: '00:00:45',
        status: 'cancelled',
        dispatcher: 'D-429',
        reason: 'Referred to Animal Control (Non-Emergency)',
        transcript: []
    },
    {
        id: '9118',
        priority: 'P2',
        incident: 'Suspicious Activity',
        location: 'Walmart Parking Lot',
        timestamp: 'Feb 13, 18:50',
        duration: '00:03:10',
        status: 'help_sent',
        dispatcher: 'D-305',
        units: 'Police Unit P-402',
        responseTime: '6m 10s',
        arrivalTime: '18:56',
        transcript: []
    },
    {
        id: '9117',
        priority: 'P1',
        incident: 'Armed Robbery',
        location: 'First National Bank, Downtown',
        timestamp: 'Feb 13, 18:15',
        duration: '00:04:45',
        status: 'help_sent',
        dispatcher: 'D-429',
        units: 'Police Units P-201, P-202, SWAT',
        responseTime: '2m 30s',
        arrivalTime: '18:17',
        transcript: []
    },
    {
        id: '9116',
        priority: 'P4',
        incident: 'Cat Stuck in Tree',
        location: '22 Elm Street',
        timestamp: 'Feb 13, 17:40',
        duration: '00:01:20',
        status: 'no_dispatch',
        dispatcher: 'D-305',
        reason: 'Advised caller to contact local tree service or wait.',
        transcript: []
    },
    {
        id: '9115',
        priority: 'P3',
        incident: 'Minor Fender Bender',
        location: 'Main St & 4th Ave',
        timestamp: 'Feb 13, 17:15',
        duration: '00:03:00',
        status: 'help_sent',
        dispatcher: 'D-429',
        units: 'Police Unit P-405',
        responseTime: '12m 00s',
        arrivalTime: '17:27',
        transcript: []
    },
    {
        id: '9114',
        priority: 'P1',
        incident: 'Severe Allergic Reaction',
        location: 'Westside High School',
        timestamp: 'Feb 13, 16:55',
        duration: '00:02:10',
        status: 'help_sent',
        dispatcher: 'D-101',
        units: 'Ambulance A-210',
        responseTime: '5m 15s',
        arrivalTime: '17:00',
        transcript: []
    },
    {
        id: '9113',
        priority: 'P4',
        incident: 'Noise Complaint',
        location: '77 Oak Lane',
        timestamp: 'Feb 13, 16:30',
        duration: '00:01:15',
        status: 'cancelled',
        dispatcher: 'D-101',
        reason: 'Caller called back to cancel, party ended.',
        transcript: []
    }
];

let currentCalls = [...allCalls];

function loadCallHistory() {
    const container = document.getElementById('history-container');
    container.innerHTML = '';

    if (currentCalls.length === 0) {
        container.innerHTML = `
            <div class="loading-state">
                <i class="fa-solid fa-clipboard-list" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-strong);"></i>
                <p>No calls found matching your criteria.</p>
                <button class="btn-outline" style="margin-top: 16px;" onclick="resetFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }

    currentCalls.forEach(call => {
        const card = document.createElement('div');
        card.className = `history-card status-${call.status}`;
        card.innerHTML = generateCardHTML(call);
        container.appendChild(card);
    });
}

function generateCardHTML(call) {
    const badges = {
        'help_sent': { icon: 'fa-check-circle', text: 'HELP SENT', class: 'status-help_sent' },
        'no_dispatch': { icon: 'fa-info-circle', text: 'NO DISPATCH REQUIRED', class: 'status-no_dispatch' },
        'in_progress': { icon: 'fa-spinner fa-spin', text: 'IN PROGRESS', class: 'status-in_progress' },
        'cancelled': { icon: 'fa-ban', text: 'CANCELLED', class: 'status-cancelled' }
    };

    const statusInfo = badges[call.status];
    const priorityClass = call.priority.toLowerCase() + '-badge';

    // Construct Display Details based on status
    let detailsHTML = '';
    if (call.status === 'help_sent' || call.status === 'in_progress') {
        detailsHTML = `
            <div class="card-details-block">
                <div><span class="detail-label">Dispatcher:</span> <span class="detail-value">${call.dispatcher}</span></div>
                <div><span class="detail-label">Response Time:</span> <span class="detail-value">${call.responseTime || '--'}</span></div>
                <div style="grid-column: span 2;"><span class="detail-label">Units:</span> <span class="detail-value">${call.units || 'Pending...'}</span></div>
                ${call.arrivalTime ? `<div><span class="detail-label">Arrived:</span> <span class="detail-value">${call.arrivalTime}</span></div>` : ''}
            </div>
        `;
    } else if (call.status === 'no_dispatch' || call.status === 'cancelled') {
        detailsHTML = `
            <div class="card-details-block">
                <div><span class="detail-label">Dispatcher:</span> <span class="detail-value">${call.dispatcher}</span></div>
                <div style="grid-column: span 2;"><span class="detail-label">Reason:</span> <span class="detail-value">${call.reason || 'N/A'}</span></div>
            </div>
        `;
    }

    // Determine status color for the new card layout
    let statusColor = 'var(--text-primary)';
    if (call.status === 'help_sent') statusColor = 'var(--success)';
    if (call.status === 'in_progress') statusColor = 'var(--warning)';
    if (call.status === 'no_dispatch') statusColor = 'var(--info)';
    if (call.status === 'cancelled') statusColor = 'var(--danger)';

    // Check for generated ticket
    const tickets = JSON.parse(localStorage.getItem('incidentTickets')) || [];
    const hasTicket = tickets.find(t => t.callId === call.id);

    let ticketBadge = '';
    if (hasTicket) {
        ticketBadge = `<button class="btn-icon" title="View Ticket" onclick="viewTicket('${hasTicket.ticketId}')" style="color: var(--info);"><i class="fa-solid fa-file-invoice"></i></button>`;
    }

    return `
        <div class="card-header">
            <div class="priority-badge ${priorityClass}">${call.priority}</div>
            <div class="meta-info">
                <span><i class="fa-regular fa-clock"></i> ${call.timestamp}</span>
                <span><i class="fa-solid fa-hashtag"></i> ${call.id}</span>
            </div>
        </div>
        
        <div class="card-body">
            <h3 class="incident-title">${call.incident}</h3>
            <div class="location-info">
                <i class="fa-solid fa-location-dot"></i> ${call.location}
            </div>
            
            <div class="response-info">
                <div class="info-item">
                    <span class="label">Status</span>
                    <span class="value" style="color: ${statusColor}">${call.status.replace('_', ' ').toUpperCase()}</span>
                </div>
                <div class="info-item">
                    <span class="label">Units</span>
                    <span class="value">${call.units || '--'}</span>
                </div>
            </div>
        </div>
        
        <div class="card-footer">
            <div class="actions">
                <button class="btn-icon" title="View Details" onclick="openDetails('${call.id}')"><i class="fa-solid fa-eye"></i></button>
                <button class="btn-icon" title="Transcript" onclick="openTranscript('${call.id}')"><i class="fa-solid fa-file-lines"></i></button>
                ${ticketBadge}
            </div>
        </div>
    `;
}

function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('historySearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        filterData(query, document.querySelector('.filter-tab.active').dataset.filter);
    });

    // Filter Tabs
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // UI Update
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Logic Update
            const category = tab.dataset.filter;
            const query = document.getElementById('historySearch').value.toLowerCase();
            filterData(query, category);
        });
    });
}

function filterData(query, category) {
    currentCalls = allCalls.filter(call => {
        const matchesSearch =
            call.incident.toLowerCase().includes(query) ||
            call.location.toLowerCase().includes(query) ||
            call.id.includes(query);

        const matchesCategory = category === 'all' || call.status === category;

        return matchesSearch && matchesCategory;
    });

    loadCallHistory();
}

function resetFilters() {
    document.getElementById('historySearch').value = '';
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(t => t.classList.remove('active'));
    tabs[0].classList.add('active'); // Set All as active
    filterData('', 'all');
}

// Modal Logic
function openDetails(id) {
    const call = allCalls.find(c => c.id === id);
    if (!call) return;

    document.getElementById('modalCallId').textContent = `#${call.id} `;

    let statusColor = 'var(--text-primary)';
    if (call.status === 'help_sent') statusColor = 'var(--success)';
    if (call.status === 'in_progress') statusColor = 'var(--warning)';
    if (call.status === 'no_dispatch') statusColor = 'var(--info)';

    document.getElementById('detailsModalBody').innerHTML = `
            < div style = "display: grid; gap: 24px;" >
            <div style="background: var(--bg-primary); padding: 16px; border-radius: var(--radius-md); border-left: 4px solid ${statusColor};">
                 <h3 style="margin-bottom: 12px; font-size: 1.1rem;">Incident Overview</h3>
                 <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 0.95rem;">
                     <div><span style="color: var(--text-secondary);">Type:</span> <strong>${call.incident}</strong></div>
                     <div><span style="color: var(--text-secondary);">Priority:</span> <span class="${call.priority.toLowerCase()}-badge" style="color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.8rem;">${call.priority}</span></div>
                     <div><span style="color: var(--text-secondary);">Location:</span> ${call.location}</div>
                     <div><span style="color: var(--text-secondary);">Time:</span> ${call.timestamp}</div>
                 </div>
            </div>
            
            <div style="background: var(--bg-primary); padding: 16px; border-radius: var(--radius-md);">
                 <h3 style="margin-bottom: 12px; font-size: 1.1rem;">Dispatch Details</h3>
                 ${call.status === 'help_sent' || call.status === 'in_progress' ? `
                 <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 0.95rem;">
                     <div><span style="color: var(--text-secondary);">Dispatcher:</span> ${call.dispatcher}</div>
                     <div><span style="color: var(--text-secondary);">Units:</span> ${call.units}</div>
                     <div><span style="color: var(--text-secondary);">Response Time:</span> ${call.responseTime}</div>
                     <div><span style="color: var(--text-secondary);">Arrival:</span> ${call.arrivalTime || 'Pending'}</div>
                 </div>
                 ` : `
                 <p style="color: var(--text-secondary);">No units dispatched.</p>
                 <p><strong>Reason:</strong> ${call.reason || 'N/A'}</p>
                 `}
            </div>
        </div >
            `;

    document.getElementById('detailsModal').classList.add('active');
}

function openTranscript(id) {
    const call = allCalls.find(c => c.id === id);
    if (!call) return;

    document.getElementById('modalCallId').textContent = `#${call.id} - TRANSCRIPT`;

    if (!call.transcript || call.transcript.length === 0) {
        document.getElementById('detailsModalBody').innerHTML = `
            < div style = "text-align: center; padding: 40px; color: var(--text-secondary);" >
                <i class="fa-solid fa-microphone-slash" style="font-size: 2rem; margin-bottom: 12px;"></i>
                <p>No transcript available for this call.</p>
            </div >
            `;
        document.getElementById('detailsModal').classList.add('active');
        return;
    }

    let html = `< div style = "display: flex; flex-direction: column; gap: 12px; max-height: 500px; overflow-y: auto; padding-right: 8px;" > `;

    call.transcript.forEach(line => {
        if (line.type === 'system') {
            html += `
            < div style = "background: rgba(245, 158, 11, 0.1); border-left: 3px solid var(--warning); padding: 8px 12px; font-size: 0.9rem; color: var(--warning-orange); font-weight: 600; border-radius: 0 4px 4px 0;" >
                ${line.text}
                </div > `;
        } else {
            const isDispatcher = line.speaker === 'Dispatcher';
            html += `
            < div style = "display: flex; gap: 12px; font-size: 0.95rem; align-items: flex-start;" >
                    <span style="color: var(--text-tertiary); font-family: monospace; font-size: 0.85rem; margin-top: 2px;">[${line.time}]</span>
                    <div style="flex: 1;">
                        <span style="font-weight: 700; color: ${isDispatcher ? 'var(--accent-primary)' : 'var(--text-primary)'}; margin-right: 8px;">${line.speaker}:</span>
                        <span style="color: var(--text-secondary); line-height: 1.4;">${line.text}</span>
                    </div>
                </div >
            `;
        }
    });
    html += `</div >
            <div style="margin-top: 20px; text-align: right;">
                <button class="btn-outline" onclick="alert('Transcript downloaded.')"><i class="fa-solid fa-download"></i> Download</button>
            </div>
        `;

    document.getElementById('detailsModalBody').innerHTML = html;
    document.getElementById('detailsModal').classList.add('active');
}

function closeDetailsModal() {
    document.getElementById('detailsModal').classList.remove('active');
}

// Close on outside click
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
