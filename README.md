# RAPID-100: Emergency Dispatch Dashboard 🚑🚓🚒

> An AI-powered Next-Generation 911 Dispatch System. This dashboard empowers emergency dispatchers with real-time analytics, AI-assisted incident analysis, and streamlined ticket generation to reduce response times and save lives.

## 🚀 The Need
Emergency dispatchers face high-pressure situations requiring split-second decisions. Traditional systems can be cluttered and slow. **RAPID-100** solves this by:
*   **reducing cognitive load** with a clean, focused UI.
*   **automating data entry** using AI to analyze call transcripts.
*   **providing real-time insights** into unit availability and active incidents.

## ✨ Key Features
*   **Real-time Dashboard**: Live metrics for Active Calls, Units Available, and Response Times.
*   **AI Incident Analysis**: Automatically detects incident type (Medical, Fire, Police) and severity from live call transcripts.
*   **Smart Ticket Generation**: One-click "Dispatch Now" creates detailed incident tickets with pre-filled fields.
*   **Ticket Editor & Inbox**: Review AI-generated drafts, make manual adjustments, and approve tickets for dispatch.
*   **Call History Archive**: Searchable database of past calls with status filtering (Help Sent, Cancelled, etc.).
*   **Secure Authentication**: Mock login system with role-based access control.
*   **Theme Customization**: Built-in Dark/Light mode toggle for different lighting environments.

## 🛠️ Tech Stack
This project is built with a focus on performance and simplicity, using **Vanilla Web Technologies** (No external frameworks required).

*   **Frontend**: HTML5, CSS3 (Modern Flexbox/Grid), JavaScript (ES6+).
*   **Icons**: FontAwesome 6.4.
*   **Fonts**: Inter (UI), JetBrains Mono (Code/IDs).
*   **Storage**: Browser LocalStorage & SessionStorage (Simulates a backend database for demo purposes).

## 🔄 Workflow Logic
1.  **Login**: User logs in securely (Mock credentials: `admin` / `admin123`).
2.  **Dashboard**: Main hub shows live stats and the dispatch queue.
3.  **Incident Detection**: The "Real-time Analysis" panel simulates a live 911 call.
4.  **Action**: Dispatcher clicks **Dispatch Now** based on AI recommendation.
5.  **Ticket Creation**: System generates a ticket ID, categorizes the incident, and saves it.
6.  **Review**: Dispatcher views the ticket in the **Inbox** (Sidebar Message Icon) or **History** page.
7.  **History**: Closed calls are archived with full details and transcripts.

## 📂 Project Structure
```
/INSYNC
├── index.html        # Main Dashboard
├── history.html      # Call History Page
├── login.html        # Authentication Page
├── styles.css        # Global Styles & Theme Variables
├── login.css         # Login-specific Styles
├── dashboard.js      # Core Dashboard Logic
├── history.js        # History Page Data Handling
├── tickets.js        # AI Ticket Generation & Editor Logic
├── script.js         # Shared Utilities
└── README.md         # Documentation
```

## 🏁 How to Run
1.  Open the folder in VS Code or any code editor.
2.  Right-click `login.html` and select **Open with Live Server** (or open the file directly in a browser).
3.  Login to access the dashboard.
