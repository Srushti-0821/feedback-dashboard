import React from 'react';
import FeedbackCard from './FeedbackCard';

const FeedbackList = ({ feedbacks }) => {
  return (
    <div>
      {feedbacks.length === 0 ? (
        <p>No feedbacks found.</p>
      ) : (
        feedbacks.map((feedback) => (
          <FeedbackCard
            key={feedback.id}
            name={feedback.name}
            email={feedback.email}
            message={feedback.body}
          />
        ))
      )}
    </div>
  );
};

export default FeedbackList;