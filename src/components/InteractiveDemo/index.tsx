import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const InteractiveDemo = (props) => {
  return (
    <div className={clsx('card', styles.interactiveDemo)}>
      <div className="card__header">
        <h3>{props.title || 'Interactive Demo'}</h3>
      </div>
      <div className="card__body">
        {props.children}
      </div>
      <div className="card__footer">
        {props.showDemoButton && (
          <button className="button button--primary">
            Launch Demo
          </button>
        )}
      </div>
    </div>
  );
};

export default InteractiveDemo;