import React, { useEffect, useState } from 'react';
import axios from 'axios';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

const App = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/comments')
      .then((res) => setFeedbacks(res.data))
      .catch((err) => console.error('Error fetching data:', err));
  }, []);

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks([newFeedback, ...feedbacks]);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>User Feedback Dashboard</h1>

      <h3>Submit Feedback:</h3>
      <FeedbackForm onAdd={handleAddFeedback} />

      <h3>All Feedbacks:</h3>
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
};

export default App;