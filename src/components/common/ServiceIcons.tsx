const SVG_MAP: Record<string, React.ReactNode> = {
  freight: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="16" height="7" rx="1.5" />
      <circle cx="5.5" cy="17.5" r="1.5" />
      <circle cx="17.5" cy="17.5" r="1.5" />
      <path d="M5.5 9.5h8.5" />
    </svg>
  ),
  parcel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 7h10l-5 5-5-5z" />
      <path d="M12 7v10" />
      <polyline points="7 7 12 12 17 7" />
      <line x1="12" y1="7" x2="12" y2="17" />
    </svg>
  ),
  warehouse: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6v12h18V6" />
      <path d="M3 12h18" />
      <rect x="4" y="4" width="16" height="6" rx="1" />
      <path d="M8 16h8" />
    </svg>
  ),
  supplychain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="12" r="1.5" />
      <circle cx="17" cy="12" r="1.5" />
      <circle cx="12" cy="7" r="1.5" />
      <circle cx="12" cy="17" r="1.5" />
      <path d="M7 12h10M12 7v10" />
    </svg>
  ),
  lastmile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11h12l2 4H1z" />
      <circle cx="6" cy="17" r="1.5" />
      <circle cx="15.5" cy="17" r="1.5" />
      <path d="M5.5 13h6" />
    </svg>
  ),
  customs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="12" rx="1.5" ry="1.5" />
      <path d="M3 12h18M12 7v10" />
      <circle cx="19" cy="9" r="1.5" />
    </svg>
  ),
  tracking: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
};

type ServiceIconProps = { name: keyof typeof SVG_MAP; size?: number };

export function ServiceIcon({ name, size = 28 }: ServiceIconProps) {
  const icon = SVG_MAP[name];
  return (
    <span className="icon" style={{ width: size, height: size, fontSize: size * 0.6 }} aria-hidden="true">
      {icon}
    </span>
  );
}

export default ServiceIcon;
