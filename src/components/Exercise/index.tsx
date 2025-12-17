import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const Exercise = (props) => {
  const [isCompleted, setIsCompleted] = useState(false);
  
  return (
    <div className={clsx('card', styles.exercise)}>
      <div className="card__header">
        <h3>{props.title || 'Exercise'}</h3>
      </div>
      <div className="card__body">
        <p>{props.children}</p>
      </div>
      <div className="card__footer">
        <button 
          className={clsx('button', 'button--secondary', isCompleted ? 'button--success' : '')}
          onClick={() => setIsCompleted(!isCompleted)}
        >
          {isCompleted ? 'Completed' : 'Mark as Completed'}
        </button>
      </div>
    </div>
  );
};

export default Exercise;