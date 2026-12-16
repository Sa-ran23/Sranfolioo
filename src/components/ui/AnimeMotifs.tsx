import React from 'react';

/** Minimalist Log Pose / Compass Rose inspired by sea exploration */
export const LogPoseCompass: React.FC<{
  className?: string;
  spinning?: boolean;
}> = ({ className = 'w-6 h-6', spinning = false }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="compassGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6D28D9" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
    </defs>
    {/* Outer glass orb bezel */}
    <circle cx="24" cy="24" r="19" stroke="url(#compassGrad)" strokeWidth="2" />
    <circle
      cx="24"
      cy="24"
      r="14.5"
      stroke="url(#compassGrad)"
      strokeWidth="1"
      strokeDasharray="2.5 3"
      opacity="0.55"
    />
    {/* Cardinal ticks */}
    <path d="M24 3V7M24 41V45M3 24H7M41 24H45" stroke="url(#compassGrad)" strokeWidth="1.8" strokeLinecap="round" />
    {/* Needle */}
    <g
      className={spinning ? 'origin-center animate-[spin_5s_linear_infinite]' : 'origin-center'}
      style={{ transformBox: 'fill-box' }}
    >
      <path d="M24 11L28 24H20L24 11Z" fill="#6D28D9" />
      <path d="M24 37L28 24H20L24 37Z" fill="#0EA5E9" opacity="0.85" />
      <circle cx="24" cy="24" r="2.6" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.4" />
    </g>
  </svg>
);

/** Delicate Sakura blossom petal SVG */
export const SakuraPetalSvg: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2C14.8 4.8 18.5 8.2 18.5 13C18.5 17.1 15.5 20.5 12 21.5C8.5 20.5 5.5 17.1 5.5 13C5.5 8.2 9.2 4.8 12 2Z"
      fill="url(#petalGrad)"
    />
    <path
      d="M12 2C12.7 5.5 12.6 10 12 14.5"
      stroke="#FFFFFF"
      strokeOpacity="0.6"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="petalGrad" x1="5.5" y1="2" x2="18.5" y2="21.5" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBCFE8" />
        <stop offset="55%" stopColor="#F9A8D4" />
        <stop offset="100%" stopColor="#DDD6FE" />
      </linearGradient>
    </defs>
  </svg>
);

/** Anime-inspired layered cumulus clouds */
export const AnimeSkyClouds: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cloudFillLeft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.45" />
      </linearGradient>
      <linearGradient id="cloudFillRight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    {/* Left cumulus cluster */}
    <path
      d="M-40 240C10 240 25 205 68 205C92 205 110 218 118 228C136 185 186 168 226 184C254 195 270 215 276 226C296 208 334 210 352 228C374 228 395 245 400 265H-40V240Z"
      fill="url(#cloudFillLeft)"
    />
    {/* Right towering anime cumulus */}
    <path
      d="M780 265C792 236 825 225 852 232C872 192 925 170 972 188C1002 152 1068 148 1104 185C1134 176 1175 190 1220 220V280H780V265Z"
      fill="url(#cloudFillRight)"
    />
  </svg>
);

/** Subtle sea horizon divider wave */
export const SeaHorizonWave: React.FC<{
  className?: string;
  fill?: string;
}> = ({ className = 'w-full h-10', fill = '#FFFFFF' }) => (
  <svg
    viewBox="0 0 1440 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 36C240 68 480 68 720 36C960 4 1200 4 1440 36V72H0V36Z"
      fill={fill}
    />
  </svg>
);

/** Minimalist sailboat silhouette for footer adventure Easter egg */
export const SailboatSilhouette: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M18 5L29 23H18V5Z" fill="#6D28D9" opacity="0.88" />
    <path d="M16.5 9L8 23H16.5V9Z" fill="#0EA5E9" opacity="0.85" />
    <path d="M5 25.5H31L27.5 30.5H8.5L5 25.5Z" fill="#4C1D95" />
    <path d="M4 32.5C9 31 13 33.5 18 32C23 30.5 27 33 32 32" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Clean bespoke preview for FAQ Admin Management System (Java + SQL) */
export const FaqAdminPreview: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-50 via-white to-sky-50 p-4 text-left">
    <div className="flex items-center justify-between border-b border-violet-100 pb-2">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        <span className="h-2 w-2 rounded-full bg-sky-400" />
        <span className="ml-1 font-mono text-[10px] font-semibold text-violet-800">
          FAQAdminController.java
        </span>
      </div>
      <span className="rounded-full bg-violet-100 px-2 py-0.5 font-mono text-[9px] font-semibold text-violet-700">
        CRUD · SQL
      </span>
    </div>
    <div className="my-auto space-y-2 py-2">
      {[
        { q: 'How are orders tracked?', active: true },
        { q: 'Reset account credentials?', active: true },
        { q: 'Legacy export format', active: false },
      ].map((row) => (
        <div
          key={row.q}
          className="flex items-center justify-between rounded-lg border border-violet-100/90 bg-white/95 px-2.5 py-1.5 shadow-xs"
        >
          <span className="truncate text-[11px] font-medium text-slate-700">{row.q}</span>
          <span
            className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
              row.active
                ? 'bg-sky-100 text-sky-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {row.active ? 'ACTIVE' : 'INACTIVE'}
          </span>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between font-mono text-[9px] text-slate-500">
      <span>SELECT * FROM faqs</span>
      <span className="text-violet-600">toggleStatus()</span>
    </div>
  </div>
);

/** Clean bespoke preview for Desk Master (Internal PHP/SQL seating portal) */
export const DeskMasterPreview: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-sky-50 via-white to-violet-50 p-4 text-left">
    <div className="flex items-center justify-between border-b border-sky-100 pb-2">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-sky-500" />
        <span className="h-2 w-2 rounded-full bg-violet-400" />
        <span className="ml-1 font-mono text-[10px] font-semibold text-sky-800">
          Desk Master · Bay A
        </span>
      </div>
      <span className="rounded-full bg-sky-100 px-2 py-0.5 font-mono text-[9px] font-semibold text-sky-700">
        PHP · SQL
      </span>
    </div>
    <div className="my-auto grid grid-cols-4 gap-1.5 py-2">
      {[
        { seat: 'A-01', used: true },
        { seat: 'A-02', used: true },
        { seat: 'A-03', used: false },
        { seat: 'A-04', used: true },
        { seat: 'B-01', used: true },
        { seat: 'B-02', used: false },
        { seat: 'B-03', used: true },
        { seat: 'B-04', used: true },
      ].map((desk) => (
        <div
          key={desk.seat}
          className={`flex flex-col items-center justify-center rounded-md border py-1.5 font-mono text-[9px] font-semibold ${
            desk.used
              ? 'border-violet-200 bg-violet-100/70 text-violet-800'
              : 'border-sky-200 bg-sky-50 text-sky-700'
          }`}
        >
          <span>{desk.seat}</span>
          <span className="mt-0.5 text-[8px] font-normal opacity-80">
            {desk.used ? 'Assigned' : 'Open'}
          </span>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between font-mono text-[9px] text-slate-500">
      <span>AV7 SCM HO</span>
      <span className="text-sky-600">Seat Allocation Matrix</span>
    </div>
  </div>
);
