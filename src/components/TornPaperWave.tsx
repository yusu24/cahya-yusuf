interface TornPaperWaveProps {
  fill?: string;
  className?: string;
}

export function TornPaperWave({fill = '#FAF7F2', className = ''}: TornPaperWaveProps) {
  return (
    <svg
      viewBox="0 0 430 42"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[34px] pointer-events-none select-none ${className}`}
    >
      <path
        d="M0,18 C18,22 32,29 52,27 C72,25 84,13 108,15 C128,17 142,28 164,25 C185,22 199,11 222,14 C244,17 256,28 281,25 C304,22 318,12 340,15 C362,18 378,29 401,24 C414,21 423,17 430,19 L430,42 L0,42 Z"
        fill={fill}
        opacity="0.35"
      />
      <path
        d="M0,24 C14,19 26,31 44,29 C61,27 72,17 92,19 C112,21 124,31 146,28 C166,25 178,16 200,19 C221,22 234,32 256,28 C277,24 290,15 312,18 C334,21 348,32 371,27 C392,22 411,17 430,22 L430,42 L0,42 Z"
        fill={fill}
      />
    </svg>
  );
}
