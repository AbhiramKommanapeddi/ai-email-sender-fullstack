import React, { useState } from 'react';

function App() {
  const [recipients, setRecipients] = useState('');
  const [prompt, setPrompt] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleGenerateEmail = async () => {
    try {
      const response = await fetch('http://localhost:5000/generate-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      if (response.ok) {
        setEmailContent(data.email);
      } else {
        alert('Failed to generate email');
      }
    } catch (error) {
      console.error('Error generating email:', error);
      alert('Backend not running or invalid response.');
    }
  };

  const handleSendEmail = async () => {
    setIsSending(true);
    try {
      const response = await fetch('http://localhost:5000/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          recipients: recipients.split(',').map((r) => r.trim()),
          content: emailContent
        })
      });

      const data = await response.json();
      if (response.ok) {
        alert('Email sent successfully!');
      } else {
        alert('Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Backend not reachable');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>AI Email Sender</h1>

      <label>Recipients (comma separated)</label>
      <input
        type="text"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        placeholder="e.g. user1@gmail.com, user2@gmail.com"
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />

      <label>Prompt for AI Email</label>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe what the email should say..."
        rows={4}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />

      <button onClick={handleGenerateEmail} style={{ marginBottom: '1rem' }}>
        Generate Email
      </button>

      <label>Generated Email (editable)</label>
      <textarea
        value={emailContent}
        onChange={(e) => setEmailContent(e.target.value)}
        rows={10}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />

      <button onClick={handleSendEmail} disabled={isSending}>
        {isSending ? 'Sending...' : 'Send Email'}
      </button>
    </div>
  );
}

export default App;
