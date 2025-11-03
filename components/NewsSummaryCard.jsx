import React from 'react';
import useOpalNews from '../src/hooks/useOpalNews';

const NewsSummaryCard = () => {
  const { news, loading, error } = useOpalNews();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h2>Opal News Summary</h2>
      <ul>
        {news.map((item, index) => (
          <li key={index}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default NewsSummaryCard;
