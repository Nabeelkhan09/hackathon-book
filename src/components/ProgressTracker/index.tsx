import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const ProgressTracker = (props) => {
  const [progress, setProgress] = useState(0);
  
  // In a real implementation, this would track actual progress
  useEffect(() => {
    // Placeholder: calculate progress based on completed items
    const completedItems = props.completedItems || 0;
    const totalItems = props.totalItems || 1;
    setProgress(Math.min(100, Math.floor((completedItems / totalItems) * 100)));
  }, [props.completedItems, props.totalItems]);

  return (
    <div className={clsx('card', styles.progressTracker)}>
      <div className="card__header">
        <h3>Your Learning Progress</h3>
      </div>
      <div className="card__body">
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className={styles.progressText}>{progress}% Complete</div>
      </div>
      <div className="card__footer">
        {props.showReset && (
          <button 
            className="button button--secondary"
            onClick={() => setProgress(0)}
          >
            Reset Progress
          </button>
        )}
      </div>
    </div>
  );
};

export default ProgressTracker;