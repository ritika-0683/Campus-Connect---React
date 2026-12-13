import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.floor(((Date.now() - start) / 3000) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 400);
      }
    }, 30);
    return () => window.clearInterval(timer);
  }, [onComplete]);
  return <div className="loading-screen" style={{ opacity: progress === 100 ? 0 : 1, transition: 'opacity .4s' }}>
    <div className="loader-content"><div className="logo-circle">CC</div><h1>CampusConnect</h1><p>College Event Management Portal</p>
      <div className="loader"><div id="progressBar" style={{ width: `${progress}%` }} /></div><div id="progressText">{progress}%</div>
      <span className="loading-text">Preparing your campus experience...</span>
    </div>
  </div>;
}
