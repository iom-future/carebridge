export function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Minimal Clinivana emblem communicating clinical continuity and vitality */}
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight
            ? 'bg-white/10 ring-1 ring-white/15'
            : 'bg-[#10243A] shadow-sm shadow-[#10243A]/15'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Clinical Continuity "C" Arc (Healthcare Blue) */}
          <path
            d="M24 10.6A9.5 9.5 0 1 0 24 25.4"
            stroke="#3978E8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Vitality "V" Check-Pulse (Soft Teal) */}
          <path
            d="M15.2 16L19.8 22L26.8 14.2"
            stroke="#55C9B5"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Patient-Centered Care Node */}
          <circle cx="20.2" cy="14" r="2.1" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-display text-xl font-bold tracking-tight leading-none ${
            isLight ? 'text-white' : 'text-[#10243A]'
          }`}
        >
          Clini<span className="text-[#3978E8]">vana</span>
        </span>
      </div>
    </div>
  )
}

