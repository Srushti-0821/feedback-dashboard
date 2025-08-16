import React from 'react';

const FeedbackCard = ({ name, email, message }) => {
  return (
    <div style={{ borderTop: '1px solid #ccc', padding: '15px 0' }}>
      <strong>{name}</strong> <span style={{ color: '#888' }}>({email})</span>
      <p style={{ marginTop: '8px' }}>{message}</p>
      <hr />
    </div>
  );
};

export default FeedbackCard;