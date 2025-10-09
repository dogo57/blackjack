// src/components/ConsumableSlot.js

import React from 'react';
import './ConsumableSlot.css';

const ConsumableSlot = ({ consumable, onUse, isDisabled }) => {
  if (!consumable) {
    return <div className="consumable-slot empty"></div>;
  }

  return (
    <div
      className={`consumable-slot ${isDisabled ? 'disabled' : ''}`}
      onClick={() => !isDisabled && onUse(consumable.id)}
      title={consumable.description}
    >
      <img src={consumable.image} alt={consumable.name} />
    </div>
  );
};

export default ConsumableSlot;