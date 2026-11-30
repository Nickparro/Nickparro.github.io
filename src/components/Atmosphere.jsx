// Cinematic backdrop for the intro slide: a deep teal wash, slow drifting colour veils
// (turquoise / crimson / bone) and a few translucent silk lines. No objects, no horizon.
export default function Atmosphere() {
  return (
    <div className="atm" aria-hidden="true">
      <i className="atm__wash" />
      <i className="atm__veil atm__veil--a" />
      <i className="atm__veil atm__veil--b" />
      <i className="atm__veil atm__veil--c" />
      <svg className="atm__silk" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <path d="M-40 640C180 520 330 760 560 640S900 360 1120 470 1380 640 1500 560" />
          <path d="M-40 700C200 600 380 820 620 700S940 440 1160 540 1400 700 1500 630" />
          <path d="M-40 580C160 440 300 700 520 560S880 280 1100 400 1380 560 1500 480" />
          <path d="M240 -40C300 160 180 300 330 460S520 700 470 940" />
          <path d="M1000 -40C940 140 1090 280 960 440S830 720 900 940" />
        </g>
      </svg>
    </div>
  );
}
