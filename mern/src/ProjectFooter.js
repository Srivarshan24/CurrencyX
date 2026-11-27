import React from 'react';

function ProjectFooter() {
  return (
    <footer className="dashboard-footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Front-End Engineering Lab. All rights reserved.</p>
        <p className="footer-meta">Structured layout built cleanly using native React state nodes.</p>
      </div>
    </footer>
  );
}

export default ProjectFooter;
