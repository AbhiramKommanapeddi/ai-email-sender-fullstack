# AI Email Sender Fullstack App

This is a full-stack AI-powered email sender application built with:

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **AI**: GROQ API
- **Email Sending**: Nodemailer (Gmail SMTP)

---

## ✨ Features

- Input email recipients and a prompt
- AI generates an editable email based on your prompt
- Sends the final email to recipients using Nodemailer
- Supports multiple recipients

---

## 📁 Folder Structure

ai-email-sender-fullstack/
├── client/ # React Frontend
└── server/ # Node.js Backend

yaml
Copy code

---

## ⚙️ Prerequisites

- Node.js (v16+)
- npm
- Gmail account with App Password enabled
- GROQ API Key

---

## 🔐 .env Setup

### Create `.env` in the `/server` directory with:

PORT=5000
GROQ_API_KEY=your_groq_api_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

yaml
Copy code

> 💡 To generate a Gmail App Password:  
> Go to [Google App Passwords](https://myaccount.google.com/apppasswords)

---

## 🚀 Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-email-sender-fullstack.git
cd ai-email-sender-fullstack
2. Backend Setup
bash
Copy code
cd server
npm install
npm start
Server will run on: http://localhost:5000

3. Frontend Setup
bash
Copy code
cd ../client
npm install
npm run dev
Frontend will run on: http://localhost:5173

🧪 Example
Input:
Recipients: test1@example.com, test2@example.com

Prompt: Write a friendly meeting invitation

Output:
AI generates:

"Hello,
I hope you're doing well! I'd love to schedule a meeting with you this week to discuss our next steps. Let me know your availability.
Best regards,
[Your Name]"

✅ Editable → then sent to the recipients.

⚠️ Troubleshooting
Backend not reachable: Ensure your backend is running at http://localhost:5000

Failed to generate email: Check your GROQ_API_KEY

Email not sent: Check your Gmail App Password and EMAIL_USER config

📦 Build for Production
Frontend
bash
Copy code
cd client
npm run build
Backend
There is no separate build step for backend. You just run it with:

bash
Copy code
npm start
📃 License
MIT – Free to use and modify

🙌 Author
Abhi Kommanapeddi
GitHub

```
