type IconProps = {
  className?: string;
};

export function BellIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      <path d="M15 18H9m8-2H7l1.2-1.4A2 2 0 0 0 8.7 13V10a3.3 3.3 0 1 1 6.6 0v3c0 .48.17.95.5 1.32L17 16Z" />
      <path d="M10.5 18a1.5 1.5 0 0 0 3 0" />
    </svg>
  );
}

export function GearIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      <path d="M12 8.8A3.2 3.2 0 1 0 12 15.2A3.2 3.2 0 1 0 12 8.8Z" />
      <path d="M19.4 13.5v-3l-2-.4a5.96 5.96 0 0 0-.7-1.6l1.2-1.7-2.1-2.1-1.7 1.2c-.52-.28-1.06-.5-1.64-.67l-.36-2.05h-3l-.36 2.05a6.53 6.53 0 0 0-1.64.67L5.4 4.7 3.3 6.8l1.2 1.7c-.3.5-.54 1.03-.7 1.6l-2 .4v3l2 .4c.16.57.4 1.1.7 1.6l-1.2 1.7 2.1 2.1 1.7-1.2c.5.29 1.04.52 1.64.68l.36 2.04h3l.36-2.04c.6-.16 1.14-.39 1.64-.68l1.7 1.2 2.1-2.1-1.2-1.7c.3-.5.54-1.03.7-1.6l2-.4Z" />
    </svg>
  );
}

export function GridIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </svg>
  );
}

export function CrmIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M4 10.5h16" />
      <path d="M6 10.5V18a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7.5" />
      <path d="M5 10.5 6.7 6h10.6L19 10.5" />
      <path d="M9 14h6" />
      <path d="M9.5 6v2.5M14.5 6v2.5" />
    </svg>
  );
}

export function ProjectIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

export function CalendarIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="M8 14h3M14 14h2" />
    </svg>
  );
}

export function UserIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="10" cy="8" r="3.2" />
      <path d="M4.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M18 8h3M19.5 6.5v3" />
    </svg>
  );
}

export function ChartIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="m7 17 10-10" />
      <path d="M11 7h6v6" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function MessageIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
      <path d="M20 15a2 2 0 0 1-2 2H9l-5 4V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z" />
    </svg>
  );
}

export function DotsIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}
