import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import ProgressTracker from '../components/ProgressTracker';

function ProgressPage() {
  return (
    <Layout title="Learning Progress" description="Track your progress through the Physical AI & Humanoid Robotics book">
      <div className={clsx('container', 'margin-vert--lg')}>
        <div className="row">
          <div className="col col--8 col--offset-2">
            <h1 className="text--center margin-bottom--xl">Your Learning Progress</h1>
            
            <ProgressTracker 
              completedItems={0}
              totalItems={64} // Total chapters across all modules
              showReset={true}
            />
            
            <div className="margin-vert--lg">
              <h2>Module Progress</h2>
              
              <div className="card margin-bottom--md">
                <div className="card__header">
                  <h3>Module 1: Foundations of Physical AI</h3>
                </div>
                <div className="card__body">
                  <p>Chapters completed: 0/16</p>
                  <div className="progressBar">
                    <div className="progressFill" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="card__footer">
                  <a className="button button--primary button--block" href="/docs/module-1-foundations/chap-01-introduction-to-physical-ai">
                    Start Module
                  </a>
                </div>
              </div>
              
              <div className="card margin-bottom--md">
                <div className="card__header">
                  <h3>Module 2: Humanoid Robot Design and Architecture</h3>
                </div>
                <div className="card__body">
                  <p>Chapters completed: 0/16</p>
                  <div className="progressBar">
                    <div className="progressFill" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="card__footer">
                  <a className="button button--secondary button--block" href="/docs/module-2-humanoid-design/chap-17-humanoid-robot-anatomy">
                    Start Module
                  </a>
                </div>
              </div>
              
              <div className="card margin-bottom--md">
                <div className="card__header">
                  <h3>Module 3: Advanced Control Systems and AI</h3>
                </div>
                <div className="card__body">
                  <p>Chapters completed: 0/16</p>
                  <div className="progressBar">
                    <div className="progressFill" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="card__footer">
                  <a className="button button--secondary button--block" href="/docs/module-3-advanced-control/chap-33-inverse-kinematics">
                    Start Module
                  </a>
                </div>
              </div>
              
              <div className="card">
                <div className="card__header">
                  <h3>Module 4: Applications and Future Directions</h3>
                </div>
                <div className="card__body">
                  <p>Chapters completed: 0/16</p>
                  <div className="progressBar">
                    <div className="progressFill" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div className="card__footer">
                  <a className="button button--secondary button--block" href="/docs/module-4-applications/chap-49-service-robotics-applications">
                    Start Module
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ProgressPage;