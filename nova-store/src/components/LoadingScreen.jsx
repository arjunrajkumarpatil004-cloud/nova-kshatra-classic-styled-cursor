import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setLeaving(true), 3000);
    const removeTimer = window.setTimeout(() => setVisible(false), 3700);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`nova-loader kshatra-chest-loader ${leaving ? 'nova-loader--leave' : ''}`} role="status" aria-label="Opening the Kshatra collection">
      <div className="chest-temple-bg" aria-hidden="true" />
      <div className="chest-stars" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i></div>
      <div className="chest-loader-content">
        <span className="chest-kicker">THE INNER SANCTUM</span>
        <div className="treasure-scene" aria-hidden="true">
          <span className="treasure-aura" />
          <span className="treasure-rays" />
          <svg className="treasure-chest" viewBox="0 0 360 250" role="img" aria-label="An ornate ancient treasure chest opening">
            <defs>
              <linearGradient id="wood" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a85e2e"/><stop offset=".48" stopColor="#63351f"/><stop offset="1" stopColor="#321d16"/></linearGradient>
              <linearGradient id="gold" x1="0" x2="1"><stop stopColor="#8d5b21"/><stop offset=".45" stopColor="#f2d18a"/><stop offset="1" stopColor="#9a6425"/></linearGradient>
              <linearGradient id="glow" x1="0" x2="0" y1="1" y2="0"><stop stopColor="#f1a52e" stopOpacity="0"/><stop offset="1" stopColor="#fff0a8" stopOpacity=".9"/></linearGradient>
            </defs>
            <ellipse cx="180" cy="220" rx="130" ry="15" fill="#080806" opacity=".55"/>
            <path className="chest-inner-glow" d="M75 145 L105 68 Q180 18 255 68 L285 145Z" fill="url(#glow)"/>
            <g className="chest-lid">
              <path d="M68 139 L68 91 Q180 5 292 91 L292 139Z" fill="url(#wood)" stroke="#d5a44d" strokeWidth="5"/>
              <path d="M82 119 Q180 44 278 119" fill="none" stroke="url(#gold)" strokeWidth="7"/>
              <path d="M98 105 L180 36 L262 105" fill="none" stroke="#d8b36b" strokeWidth="3"/>
              <path d="M180 51 l12 20 -12 20 -12-20z" fill="#d8b36b"/>
              <path d="M68 133 H292" stroke="#e1bd73" strokeWidth="9"/>
            </g>
            <g className="chest-base">
              <path d="M68 132 H292 V207 Q292 218 280 218 H80 Q68 218 68 207Z" fill="url(#wood)" stroke="#d5a44d" strokeWidth="5"/>
              <path d="M78 151 H282 M78 201 H282" stroke="url(#gold)" strokeWidth="8"/>
              <path d="M98 143 V209 M262 143 V209" stroke="#d8b36b" strokeWidth="5"/>
              <path d="M157 137 H203 V178 Q180 197 157 178Z" fill="url(#gold)" stroke="#f1d18b" strokeWidth="3"/>
              <circle cx="180" cy="159" r="9" fill="#63351f" stroke="#f5d995" strokeWidth="3"/>
              <path d="M68 146 H292" stroke="#321d16" strokeWidth="2" opacity=".6"/>
            </g>
          </svg>
          <span className="treasure-spark spark-one">✦</span><span className="treasure-spark spark-two">✧</span><span className="treasure-spark spark-three">✦</span>
        </div>
        <div className="chest-wordmark">KSHATRA<span>✦</span></div>
        <p className="chest-caption">A collection forged in heritage</p>
        <div className="chest-progress"><span /></div>
        <span className="chest-footnote">CRAFT · CHARACTER · COURAGE</span>
      </div>
    </div>
  );
}
