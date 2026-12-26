import { Link } from 'react-router-dom';

export function AnnSetuIcon({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
      {/* Heart outline left arch */}
      <path
        d="M39 67C24 55 23 34 38 25C49 18 61 24 64 33C59 27 48 25 40 31C30 39 30 55 41 66Z"
        fill="#14532D"
      />
      {/* Heart outline right arch */}
      <path
        d="M89 67C104 55 105 34 90 25C79 18 67 24 64 33C69 27 80 25 88 31C98 39 98 55 87 66Z"
        fill="#16A34A"
      />
      {/* Leaf inside bowl */}
      <path
        d="M42 66C41 51 45 41 44 37C55 39 64 49 64 65C56 66 48 66 42 66Z"
        fill="#14532D"
      />
      <path
        d="M48 45C52 50 56 57 58 64"
        stroke="#F0FDF4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Fruit/Apple inside bowl */}
      <path
        d="M66 65C65 53 71 46 79 46C86 46 91 53 89 65H66Z"
        fill="#16A34A"
      />
      <path d="M78 46C78 41 76 38 74 36" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M79 41C82 37 87 37 89 39C86 42 82 43 79 41Z" fill="#16A34A" />
      {/* Bowl */}
      <path
        d="M36 67H92C92 82 80 93 64 93C48 93 36 82 36 67Z"
        fill="#16A34A"
      />
      {/* Left cradling hand */}
      <path
        d="M20 68C17 69 17 75 19 83C22 93 31 101 44 106C51 109 58 112 61 116C60 107 52 100 41 94C32 89 27 81 24 72C23 69 22 67 20 68Z"
        fill="#14532D"
      />
      <path
        d="M28 73C30 82 36 90 48 95C54 98 59 101 61 105C55 100 46 97 38 92C31 87 27 80 28 73Z"
        fill="#14532D"
      />
      {/* Right cradling hand */}
      <path
        d="M108 68C111 69 111 75 109 83C106 93 97 101 84 106C77 109 70 112 67 116C68 107 76 100 87 94C96 89 101 81 104 72C105 69 106 67 108 68Z"
        fill="#14532D"
      />
      <path
        d="M100 73C98 82 92 90 80 95C74 98 69 101 67 105C73 100 82 97 90 92C97 87 101 80 100 73Z"
        fill="#14532D"
      />
    </svg>
  );
}

export function BrandMark({ to = '/', compact = false }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/95 border border-[#14532D]/12 shadow-sm transition-transform duration-150 group-hover:scale-[1.03]">
        <AnnSetuIcon className="h-8 w-8" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-[17px] font-bold tracking-tight">
            <span className="text-[#0F172A]">Ann</span>
            <span className="text-[#15803D]">Setu</span>
          </span>
          <span className="text-[10px] font-medium text-[#16A34A] mt-0.5">
            Surplus Recovery Network
          </span>
        </div>
      )}
    </Link>
  );
}
