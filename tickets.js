// Automated Incident Ticket System
// Handles AI analysis simulation and ticket generation

// Mock AI Analysis Service
async function analyzeTranscriptWithAI(transcript) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Return structured data based on the Request's "Sample AI Response"
    // In a real app, this would process the specific transcript text.
    return {
        caller: {
            name: "Michael Johnson",
            phone: "(555) 123-4567",
            relationship: "Son of patient",
            language: "English",
            emotionalState: "Panicked but coherent"
        },
        incident: {
            type: "Medical Emergency",
            category: "Cardiac Arrest",
            priority: "P1",
            severity: "Life-threatening",
            summary: "67-year-old male experiencing severe chest pain and difficulty breathing. Patient is conscious but in distress. High suspicion of cardiac event requiring immediate ALS response.",
            keyFacts: [
                "Severe chest pain",
                "Difficulty breathing",
                "Patient conscious but distressed",
                "Known hypertension"
            ]
        },
        patient: {
            name: "Robert Johnson",
            age: 67,
            gender: "Male",
            condition: "Conscious, difficulty breathing",
            symptoms: [
                "Severe chest pain",
                "Sweating",
                "Shortness of breath"
            ],
            medicalHistory: [
                "Hypertension",
                "Takes blood pressure medication"
            ],
            allergies: "None reported"
        },
        location: {
            address: "124 Main Street, Apt 3B",
            city: "Downtown",
            coordinates: {
                lat: 40.7128,
                lng: -74.0060
            },
            landmarks: "Above corner pharmacy, red brick building",
            buildingDetails: "Third floor apartment, elevator available",
            accessInfo: "Main entrance accessible"
        },
        scene: {
            hazards: [],
            peopleInvolved: 2,
            ongoingThreats: ["Medical deterioration possible"],
            environment: "Indoor, residential, well-lit"
        },
        aiAnalysis: {
            confidence: 98,
            riskFactors: [
                "Age over 65",
                "Chest pain description matches MI",
                "Difficulty breathing",
                "Known hypertension"
            ],
            recommendedResponse: "ALS Ambulance + Fire backup",
            timeCritical: true
        },
        specialInstructions: [
            "Patient is on third floor - use elevator",
            "Son will meet responders at main entrance",
            "Patient has been positioned sitting up",
            "Building has AED available in lobby"
        ]
    };
}

// Generate unique ticket ID
function generateTicketId() {
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0];
    const random = Math.floor(Math.random() * 10000);
    return `INC-${dateStr}-${random}`;
}

// Main Generation Function
async function generateIncidentTicket(callId, transcriptData) {
    console.log(`Starting Ticket Generation for Call #${callId}...`);

    // 1. Show Generating Toast/Indicator (Implementation depends on UI)
    showToast("🤖 AI Analysis in progress...", "info");

    // 2. Mock AI Analysis
    const aiAnalysis = await analyzeTranscriptWithAI(transcriptData);

    // 3. Create Ticket Object
    const ticket = {
        ticketId: generateTicketId(),
        callId: callId,
        status: "active",
        createdAt: new Date().toISOString(),
        ...aiAnalysis,
        dispatch: {
            dispatcherId: sessionStorage.getItem('dispatcherId') || 'D-429',
            unitsDispatched: ['Ambulance A-204', 'Fire F-102'], // Mocked for now
            eta: "4 minutes"
        }
    };

    // 4. Save (Mock Database via SessionStorage)
    saveTicket(ticket);

    // 5. Show Preview
    showTicketPreviewModal(ticket);

    showToast("✅ Ticket Generated Successfully", "success");
    return ticket;
}

function saveTicket(ticket) {
    let tickets = JSON.parse(localStorage.getItem('incidentTickets')) || [];
    tickets.unshift(ticket); // Add to top
    localStorage.setItem('incidentTickets', JSON.stringify(tickets));
}

// UI Handlers

// --- Preview Modal ---
function showTicketPreviewModal(ticket) {
    const modal = document.getElementById('ticketPreviewModal');
    if (!modal) return;

    // Store current ticket ID on the modal for reference
    modal.dataset.currentTicketId = ticket.ticketId;

    // Populate Modal
    document.getElementById('prev-ticket-id').textContent = ticket.ticketId;
    document.getElementById('prev-type').textContent = `${ticket.incident.type} - ${ticket.incident.category}`;
    document.getElementById('prev-priority').textContent = `${ticket.incident.priority} - ${ticket.incident.severity}`; // Removed double extraction if previously full string
    document.getElementById('prev-patient').textContent = `${ticket.patient.name}, ${ticket.patient.age}${ticket.patient.gender === 'Male' ? 'M' : 'F'}`;
    document.getElementById('prev-location').textContent = ticket.location.address;
    document.getElementById('prev-units').textContent = ticket.dispatch.unitsDispatched.join(', ');

    modal.classList.add('active');
}

function closeTicketModal() {
    document.getElementById('ticketPreviewModal').classList.remove('active');
}

function openEditorForCurrentPreview() {
    const modal = document.getElementById('ticketPreviewModal');
    const ticketId = modal.dataset.currentTicketId;
    closeTicketModal();
    openTicketEditor(ticketId);
}

function approveTicketFromPreview() {
    const modal = document.getElementById('ticketPreviewModal');
    const ticketId = modal.dataset.currentTicketId;
    // In a real app, update status to 'Approved'
    closeTicketModal();
    showToast(`Ticket ${ticketId} Approved & Sent`, 'success');
}

// --- Editor Modal ---
function openTicketEditor(ticketId) {
    const tickets = JSON.parse(localStorage.getItem('incidentTickets')) || [];
    const ticket = tickets.find(t => t.ticketId === ticketId);
    if (!ticket) return;

    // Populate Fields
    document.getElementById('edit-ticket-id').textContent = ticket.ticketId;
    document.getElementById('edit-ticket-id-hidden').value = ticket.ticketId;

    document.getElementById('edit-type').value = ticket.incident.type;
    document.getElementById('edit-category').value = ticket.incident.category;
    document.getElementById('edit-priority').value = ticket.incident.priority; // Ensure value matches option value

    document.getElementById('edit-caller-name').value = ticket.caller.name;
    document.getElementById('edit-caller-phone').value = ticket.caller.phone;
    document.getElementById('edit-caller-rel').value = ticket.caller.relationship;

    document.getElementById('edit-patient-name').value = ticket.patient.name;
    document.getElementById('edit-patient-age').value = ticket.patient.age;
    document.getElementById('edit-patient-gender').value = ticket.patient.gender;
    document.getElementById('edit-patient-condition').value = ticket.patient.condition;

    document.getElementById('edit-address').value = ticket.location.address;
    document.getElementById('edit-access').value = ticket.location.accessInfo;

    document.getElementById('ticketEditorModal').classList.add('active');
}

function closeTicketEditor() {
    document.getElementById('ticketEditorModal').classList.remove('active');
}

function saveAndApproveTicket() {
    const ticketId = document.getElementById('edit-ticket-id-hidden').value;
    let tickets = JSON.parse(localStorage.getItem('incidentTickets')) || [];
    const index = tickets.findIndex(t => t.ticketId === ticketId);

    if (index === -1) return;

    // Update Ticket Object
    const t = tickets[index];
    t.incident.type = document.getElementById('edit-type').value;
    t.incident.category = document.getElementById('edit-category').value;
    t.incident.priority = document.getElementById('edit-priority').value;

    t.caller.name = document.getElementById('edit-caller-name').value;
    t.caller.phone = document.getElementById('edit-caller-phone').value;
    t.caller.relationship = document.getElementById('edit-caller-rel').value;

    t.patient.name = document.getElementById('edit-patient-name').value;
    t.patient.age = document.getElementById('edit-patient-age').value;
    t.patient.gender = document.getElementById('edit-patient-gender').value;
    t.patient.condition = document.getElementById('edit-patient-condition').value;

    t.location.address = document.getElementById('edit-address').value;
    t.location.accessInfo = document.getElementById('edit-access').value;

    t.manuallyEdited = true;
    t.updatedAt = new Date().toISOString();

    // Save
    tickets[index] = t;
    localStorage.setItem('incidentTickets', JSON.stringify(tickets));

    closeTicketEditor();
    showToast("Ticket Updated & Approved", "success");

    // Refresh Inbox if open
    if (document.getElementById('ticketInboxModal').classList.contains('active')) {
        openTicketInbox();
    }
}

function resetToAI() {
    // In a real app, we'd fetch the original AI draft or store a copy.
    // For now, just show a toast for simulation.
    showToast("Reset to original AI draft", "info");
}

// --- Inbox (List) ---
function openTicketInbox() {
    const modal = document.getElementById('ticketInboxModal');
    const container = document.getElementById('ticket-inbox-list');
    const tickets = JSON.parse(localStorage.getItem('incidentTickets')) || [];

    container.innerHTML = '';

    if (tickets.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">No tickets generated yet.</div>';
    } else {
        tickets.forEach(t => {
            const item = document.createElement('div');
            item.className = 'ticket-list-item';
            item.onclick = () => {
                closeInboxModal();
                openTicketEditor(t.ticketId); // Click to edit/view
            };

            const time = new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            item.innerHTML = `
                <div class="ticket-item-main">
                    <div class="ticket-item-header">
                        <span class="t-status active"></span>
                        <span>${t.incident.type}</span>
                        <span class="badge-p1" style="font-size: 0.75rem;">${t.incident.priority}</span>
                    </div>
                    <div class="ticket-item-sub">
                        ${t.ticketId} • ${t.location.address}
                    </div>
                </div>
                <div class="ticket-item-meta">
                    <div>${time}</div>
                    <div>${t.patient.name}</div>
                </div>
            `;
            container.appendChild(item);
        });
    }

    modal.classList.add('active');
}

function closeInboxModal() {
    document.getElementById('ticketInboxModal').classList.remove('active');
}


function showToast(message, type = 'info') {
    // Simple toast implementation
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-check' : 'fa-info-circle'}"></i> ${message}`;
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);

    // Remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Expose functions globally
window.generateIncidentTicket = generateIncidentTicket;
window.showTicketPreviewModal = showTicketPreviewModal;
window.closeTicketModal = closeTicketModal;
window.openTicketEditor = openTicketEditor;
window.closeTicketEditor = closeTicketEditor;
window.openTicketInbox = openTicketInbox;
window.closeInboxModal = closeInboxModal;
window.saveAndApproveTicket = saveAndApproveTicket;
window.resetToAI = resetToAI;
window.openEditorForCurrentPreview = openEditorForCurrentPreview;
window.approveTicketFromPreview = approveTicketFromPreview;
