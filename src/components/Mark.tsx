export default function Mark({ size = 24, animate = true }: { size?: number; animate?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={
        animate
          ? { animation: "synapse-pulse 4.2s ease-in-out infinite" }
          : undefined
      }
    >
      <defs>
        <radialGradient id="synapse-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#f3b8ff" />
          <stop offset="100%" stopColor="#9061f9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="synapse-dendrite" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a6ff" />
          <stop offset="100%" stopColor="#6d3fd1" />
        </linearGradient>
      </defs>
      <g stroke="url(#synapse-dendrite)" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M50 50 L50 14" /><path d="M50 50 L68 20" /><path d="M50 50 L80 34" />
        <path d="M50 50 L86 52" /><path d="M50 50 L78 70" /><path d="M50 50 L62 84" />
        <path d="M50 50 L38 84" /><path d="M50 50 L22 70" /><path d="M50 50 L14 52" />
        <path d="M50 50 L20 34" /><path d="M50 50 L32 20" />
        <path d="M50 14 L46 4" /><path d="M80 34 L92 30" /><path d="M78 70 L88 78" />
        <path d="M22 70 L12 78" /><path d="M20 34 L8 30" />
      </g>
      <circle cx="50" cy="50" r="16" fill="url(#synapse-core)" />
      <path d="M28 20 L14 34 L14 66 L28 80" stroke="#3b82f6" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 20 L86 34 L86 66 L72 80" stroke="#3b82f6" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
