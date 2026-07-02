export default function Logo({ className = '', dark = false }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 font-extrabold text-[1.35rem] ${className}`} aria-label="HiMart bosh sahifa">
      <span
        className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[11px] bg-ink"
        style={{ boxShadow: '3px 3px 0 #FF6B1A' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-[26px] w-[26px]">
          <path d="M2 4h2.2l1.2 9.2A2 2 0 0 0 7.4 15H17a2 2 0 0 0 2-1.7l1-5.8H6" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="20" r="1.6" fill="#FF6B1A" />
          <circle cx="17" cy="20" r="1.6" fill="#FF6B1A" />
        </svg>
      </span>
      <span className={dark ? 'text-cream' : 'text-ink'}>
        Hi<b className="text-orange-deep">Mart</b>
      </span>
    </a>
  )
}
