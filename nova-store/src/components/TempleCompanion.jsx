import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function TempleCompanion() {
  const [mood, setMood] = useState('curious');
  const location = useLocation();

  useEffect(() => {
    let reset;
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 9;
      const y = (event.clientY / window.innerHeight - 0.5) * 6;
      document.documentElement.style.setProperty('--companion-x', `${x}px`);
      document.documentElement.style.setProperty('--companion-y', `${y}px`);
    };
    const onClick = (event) => {
      const spark = document.createElement('span');
      spark.className = 'kshatra-click-spark';
      spark.style.left = `${event.clientX}px`;
      spark.style.top = `${event.clientY}px`;
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 850);
      setMood('excited');
      window.clearTimeout(reset);
      reset = window.setTimeout(() => setMood('curious'), 1350);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      window.clearTimeout(reset);
    };
  }, [location.pathname]);

  return (
    <div className={`temple-companion ${mood}`} aria-hidden="true">
      <span className="companion-thought">{mood === 'excited' ? 'A fine choice!' : 'What shall we explore?'}</span>
      <div className="companion-figure">
        <span className="companion-plume">✦</span>
        <span className="companion-turban">◉</span>
        <span className="companion-face"><i /><i /><b /></span>
        <span className="companion-body">⚔</span>
      </div>
    </div>
  );
}
