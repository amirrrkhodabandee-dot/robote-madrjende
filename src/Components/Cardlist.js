
import React from 'react';
import Card from './Card';

const Cardlist = ({ robots }) => {

  const CardComponent = robots.map((user) => {
    return (
      <Card
        key={user.id}
        id={user.id}
        name={user.name}
        email={user.email}
        username={user.username}
      />
    );
  });

  return (
    <div>
      {CardComponent}
    </div>
  );
};

export default Cardlist;
