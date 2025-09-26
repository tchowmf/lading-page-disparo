import React, { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const [attachment, setAttachment] = useState(null);
  const [status, setStatus] = useState(0);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleAttachmentChange = (e) => {
    if (e.target.files) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert('Please select a file.');
      return;
    }

    const formData = new FormData();
    formData.append('message', String(message));
    formData.append('file', file);
    if (attachment) {
      formData.append('attachment', attachment);
    }

    try {
      const response = await fetch('https://n8n.vitormf.dev/webhook/9180c616-8ac6-485b-928f-882415843aae', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        console.log('Upload successful');
        setStatus(100);
      } else {
        console.error('Upload failed');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Landing Page</h1>
        <div className="form-container">
          <textarea
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
          />
          <label htmlFor="excel-upload">Excel File:</label>
          <input
            id="excel-upload"
            type="file"
            accept=".xls,.xlsx"
            onChange={handleFileChange}
          />
          <label htmlFor="attachment-upload">Attachment (Image or PDF):</label>
          <input
            id="attachment-upload"
            type="file"
            accept="image/*,.pdf"
            onChange={handleAttachmentChange}
          />
          <button onClick={handleSubmit}>Send</button>
          <div className="status-bar-container">
            <div
              className="status-bar"
              style={{ width: `${status}%` }}
            ></div>
          </div>
          {status > 0 && <p>{status === 100 ? 'Complete' : `${status}%`}</p>}
        </div>
      </header>
    </div>
  );
}

export default App;
