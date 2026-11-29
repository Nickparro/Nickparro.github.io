import { asset } from '../data.js';

// Vaporwave backdrop: gradient sky, striped sun, mountains, perspective grid floor and palm silhouettes.
export default function VaporScene({ palms = true, className = '' }) {
  return (
    <div className={`vw ${className}`} aria-hidden="true">
      <div className="vw__sky">
        <div className="vw__sun"><div className="vw__disc" /></div>
      </div>
      <svg className="vw__peaks" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b2478" />
            <stop offset="1" stopColor="#150f3b" />
          </linearGradient>
        </defs>
        <path
          d="M0 100V64L70 50L140 72L220 30L300 68L360 54L440 84L520 66L580 100H860L930 76L1010 56L1090 82L1180 38L1260 70L1340 50L1440 68V100Z"
          fill="url(#pk)"
          stroke="rgba(255,150,200,.45)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="vw__floor">
        <div className="vw__grid"><div className="vw__lines" /></div>
      </div>
      {palms && <img className="vw__layer" style={{ '--d': 16 }} src={asset('bank/palmera.png')} alt="" decoding="async" />}
    </div>
  );
}
