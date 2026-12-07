# MailPilot – Cold Email Outreach Workspace

A full-stack web application designed to organize leads, create personalized cold email drafts, and manage outreach campaigns from a single dashboard.

## Overview

MailPilot helps users manage professional outreach activities through a simple and organized workspace. Users can save contacts, prepare personalized email drafts, and organize campaigns for review.

## Key Features

- **Lead Management:** Add, view, and delete leads.
- **Email Validation:** Validate required contact information and prevent duplicate email addresses.
- **Personalized Email Drafts:** Generate email drafts using a rule-based template system.
- **Email Editing:** Edit email subjects and message content before saving.
- **Campaign Management:** Save campaigns and manage their Draft or Ready status.
- **Dashboard:** View lead and campaign statistics.
- **Responsive Interface:** Clean and user-friendly workspace.
## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
MailPilot/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MailPilot
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd MailPilot/frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Application Modules

### 1. Overview
Displays dashboard statistics and recent leads.

### 2. Leads
Allows users to add, view, and delete contact information.

### 3. Email Studio
Helps prepare personalized email drafts with editable subjects and message content.

### 4. Campaigns
Allows users to save campaign drafts and update their status.

## Important Notes

- The current email generator uses a rule-based, template-based approach.
- It does not currently connect to an AI model.
- Emails are not automatically sent.
- Campaigns are saved for review.
- Users should review email content before sending it manually.

## Security

- Environment variables are used for sensitive configuration.
- MongoDB credentials should never be committed to GitHub.
- The `.env` file must remain excluded from version control.

## Future Improvements

- AI-powered email generation.
- Email provider integration.
- Automated email scheduling.
- Campaign performance analytics.
- Follow-up email management.

## Author

**Anushka Singh**

Full Stack Developer | BCA Student

GitHub: [anushkasingh25-ui](https://github.com/anushkasingh25-ui)

---

**MailPilot – Organize Leads. Create Better Emails. Manage Outreach.**