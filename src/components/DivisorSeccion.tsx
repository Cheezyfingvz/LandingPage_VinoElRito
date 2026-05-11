import { useId } from 'react';

interface Props {
  invertir?: boolean;
}

export default function DivisorSeccion({ invertir = false }: Props) {
  const idGradiente = useId();

  return (
    <div className="relative w-full h-16 md:h-24 overflow-hidden bg-obsidian">
      <svg
        viewBox="0 0 1440 100"
        className={`absolute inset-0 w-full h-full ${invertir ? 'scale-y-[-1]' : ''}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z"
          fill={`url(#${idGradiente})`}
        />
        <defs>
          <linearGradient id={idGradiente} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#bda67a" stopOpacity="0" />
            <stop offset="50%" stopColor="#bda67a" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#bda67a" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
