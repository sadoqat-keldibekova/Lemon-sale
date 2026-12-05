function LeafShape({ x, y, rotate = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0C-42-5-49-34-37-52C-8-51 8-29 0 0Z" fill="#326b3d" />
      <path d="M-1-2C-16-22-25-35-35-47" fill="none" stroke="#90a95c" strokeWidth="2" />
    </g>
  );
}

function Lemon({ x, y, rotate = 0, scale = 1, sliced = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="45" ry="29" fill="#e9ad19" />
      <ellipse cx="0" cy="-2" rx="42" ry="27" fill="#f8cf3c" />
      <path d="M-39-5C-21-19 18-21 38-5" fill="none" stroke="#ffe985" strokeWidth="3" opacity=".8" />
      <path d="M-42 0l-7-5 5 11M42 0l7-5-5 11" fill="#e9ad19" />
      {sliced && (
        <g transform="translate(62 28)">
          <circle r="34" fill="#f4c52f" stroke="#fff1aa" strokeWidth="5" />
          <circle r="25" fill="#fff5c8" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path key={angle} d="M0 0L0-23" stroke="#f4c52f" strokeWidth="2" transform={`rotate(${angle})`} />
          ))}
          <circle r="3" fill="#e9ad19" />
        </g>
      )}
    </g>
  );
}

function Glass({ x, y, lemonade = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-54-80H54L44 77Q0 91-44 77Z" fill="#ffffff" fillOpacity=".42" stroke="#ffffff" strokeWidth="6" />
      <path d="M-46 5H47L43 73Q0 85-41 73Z" fill={lemonade ? "#f5c52f" : "#c58a39"} />
      <path d="M-44 8Q0 18 46 8" fill="none" stroke="#fff2ad" strokeWidth="4" opacity=".8" />
      <path d="M16-91L50-10" stroke="#f5f0d7" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-24" cy="28" r="13" fill="#fff1a1" opacity=".9" />
      <circle cx="23" cy="54" r="9" fill="#fff1a1" opacity=".75" />
      <circle cx="-23" cy="-40" r="7" fill="#fff" opacity=".75" />
      <circle cx="-5" cy="-60" r="5" fill="#fff" opacity=".65" />
    </g>
  );
}

export default function SceneIllustration({ stage }) {
  return (
    <svg className="scene-illustration" viewBox="0 0 760 570" role="img" aria-label="Limon mahsulotlari hikoyasi uchun tasvir">
      <defs>
        <linearGradient id="sceneBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4ebcb" />
          <stop offset="1" stopColor="#e9e2c7" />
        </linearGradient>
        <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".84" />
          <stop offset="1" stopColor="#ecf1dc" stopOpacity=".52" />
        </linearGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="13" />
          <feOffset dy="16" />
          <feComponentTransfer><feFuncA type="linear" slope=".2" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="10" y="12" width="740" height="546" rx="28" fill="url(#sceneBg)" />
      <circle cx="582" cy="138" r="79" fill="#fff1ad" opacity=".68" />
      <path d="M10 427Q185 367 352 426T750 405V558H10Z" fill="#d2d9b4" />
      <ellipse cx="382" cy="468" rx="220" ry="26" fill="#667d48" opacity=".17" />

      {stage === 0 && (
        <g filter="url(#softShadow)">
          <path d="M120 374Q288 229 625 168M286 277Q213 200 151 174M403 232Q425 154 489 124M490 198Q561 230 631 218" fill="none" stroke="#654c2a" strokeWidth="18" strokeLinecap="round" />
          <LeafShape x={155} y={179} rotate={-55} scale={1.18} />
          <LeafShape x={199} y={209} rotate={140} />
          <LeafShape x={482} y={129} rotate={-12} scale={1.1} />
          <LeafShape x={523} y={190} rotate={150} scale={1.1} />
          <LeafShape x={630} y={218} rotate={-8} />
          <LeafShape x={306} y={265} rotate={-35} />
          <Lemon x={300} y={316} rotate={24} scale={1.24} />
          <Lemon x={488} y={276} rotate={-18} scale={1.03} />
          <path d="M291 278q-7-17 8-23q13 5 8 19" fill="#39633b" />
          <path d="M480 237q-5-13 8-18q11 4 7 15" fill="#39633b" />
        </g>
      )}

      {stage === 1 && (
        <g filter="url(#softShadow)">
          <ellipse cx="381" cy="420" rx="178" ry="27" fill="#9c7d4d" opacity=".28" />
          <path d="M241 391Q380 357 521 391L500 425Q379 451 260 425Z" fill="#c69a5e" />
          <path d="M260 388H502V404Q383 433 260 404Z" fill="#dfbd80" />
          <Glass x={367} y={320} lemonade />
          <Lemon x={524} y={348} rotate={-22} scale=".65" sliced />
          <circle cx="279" cy="350" r="7" fill="#fff" opacity=".7" />
          <circle cx="300" cy="325" r="5" fill="#fff" opacity=".7" />
          <path d="M272 281q-12-26 5-43M300 268q-7-24 10-39" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".65" />
        </g>
      )}

      {stage === 2 && (
        <g filter="url(#softShadow)">
          <ellipse cx="379" cy="427" rx="188" ry="26" fill="#9c7d4d" opacity=".25" />
          <path d="M268 250Q380 229 492 250L476 407Q380 434 284 407Z" fill="url(#jarGlass)" stroke="#fff" strokeWidth="8" />
          <path d="M282 313Q380 324 480 313L471 394Q380 415 292 394Z" fill="#d99a32" />
          <path d="M281 316Q375 290 480 315" fill="none" stroke="#ffdb6c" strokeWidth="9" />
          <path d="M261 244Q380 223 501 244L495 268Q381 289 267 267Z" fill="#527044" />
          <path d="M275 231Q381 211 488 231L501 244Q381 265 261 244Z" fill="#78905c" />
          <path d="M309 344q38-27 68 3t66 1" fill="none" stroke="#ffdd6e" strokeWidth="12" strokeLinecap="round" />
          <circle cx="342" cy="304" r="11" fill="#fff0a3" />
          <Lemon x={535} y={379} rotate={-18} scale=".58" sliced />
          <LeafShape x={256} y={218} rotate={-40} scale=".68" />
        </g>
      )}

      {stage === 3 && (
        <g filter="url(#softShadow)">
          <path d="M200 301L565 301L534 433L230 433Z" fill="#a96f3d" />
          <path d="M190 281H575V316H190Z" fill="#c58a51" />
          <path d="M214 318H255V429H214ZM327 318H368V429H327ZM440 318H481V429H440ZM544 318H566V429H544Z" fill="#d29a5b" />
          <path d="M197 337H558M204 390H545" stroke="#8f5c34" strokeWidth="7" opacity=".72" />
          <Lemon x={271} y={276} rotate={-15} scale=".9" />
          <Lemon x={370} y={260} rotate={13} scale="1.04" />
          <Lemon x={468} y={279} rotate={-7} scale=".9" />
          <LeafShape x={329} y={242} rotate={-25} scale=".65" />
          <LeafShape x={402} y={237} rotate={145} scale=".62" />
          <circle cx="584" cy="219" r="34" fill="#fffaf0" />
          <path d="M570 219l10 10 20-23" fill="none" stroke="#54804e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
