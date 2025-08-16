import React, { useState } from 'react';

const FeedbackForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFeedback = {
      id: Date.now(),
      name,
      email,
      body: message, 
    };

    onAdd(newFeedback);

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        required
        onChange={(e) => setName(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />

      <textarea
        placeholder="Enter your feedback"
        value={message}
        required
        onChange={(e) => setMessage(e.target.value)}
        rows="4"
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      ></textarea>

      <button type="submit" style={{ padding: '10px 20px' }}>
        Submit Feedback
      </button>
    </form>
  );
};

export default FeedbackForm;