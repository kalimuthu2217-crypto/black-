export function MenuIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="40" y1="128" x2="216" y2="128" />
      <line x1="40" y1="64" x2="216" y2="64" />
      <line x1="40" y1="192" x2="216" y2="192" />
    </svg>
  );
}

export function CloseIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="200" y1="56" x2="56" y2="200" />
      <line x1="200" y1="200" x2="56" y2="56" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16, strokeWidth = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="64" y1="192" x2="192" y2="64" />
      <polyline points="88 64 192 64 192 168" />
    </svg>
  );
}

export function WhatsappIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M72,104a32,32,0,0,1,32-32l16,32-12.32,18.47a48.19,48.19,0,0,0,25.85,25.85L152,136l32,16a32,32,0,0,1-32,32A80,80,0,0,1,72,104Z" />
      <path d="M32.27,211.73,45.8,171.16A96,96,0,1,1,84.84,210.2L44.27,223.73A8,8,0,0,1,32.27,211.73Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="32" y="32" width="192" height="192" rx="48" />
      <circle cx="128" cy="128" r="40" />
      <circle cx="180" cy="76" r="10" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="128" cy="128" r="96" />
      <path d="M168,88H152a24,24,0,0,0-24,24V224" />
      <line x1="96" y1="144" x2="160" y2="144" />
    </svg>
  );
}

export function ServiceIcon({ name, size = 32 }) {
  switch (name) {
    case "blueprint":
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M24,176V64A24,24,0,0,1,48,40H64V152H48A24,24,0,0,0,24,176Z" />
          <path d="M24,176a24,24,0,0,0,24,24H232V64H64" />
          <path d="M128,96V160" />
          <path d="M168,96V128H128" />
          <path d="M168,160V128" />
        </svg>
      );
    case "cube":
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M124.22,26.82a8,8,0,0,1,7.56,0l88,48A8,8,0,0,1,224,81.84v92.32a8,8,0,0,1-4.22,7l-88,48a8,8,0,0,1-7.56,0l-88-48A8,8,0,0,1,32,174.16V81.84a8,8,0,0,1,4.22-7Z" />
          <polyline points="32.96 78 128 130 223.04 78" />
          <line x1="128" y1="130" x2="128" y2="230" />
        </svg>
      );
    case "ruler":
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="26.2" y="82.75" width="203.6" height="90.51" rx="8" transform="translate(-53.02 128) rotate(-45)" />
          <line x1="132" y1="60" x2="164" y2="92" />
          <line x1="96" y1="96" x2="128" y2="128" />
          <line x1="60" y1="132" x2="92" y2="164" />
        </svg>
      );
    case "armchair":
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M48,104V72a32,32,0,0,1,32-32h96a32,32,0,0,1,32,32v32" />
          <path d="M208,168v32a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V168" />
          <path d="M80,168V136a48,48,0,0,1,96,0v32" />
          <path d="M48,168a32,32,0,0,1,0-64,32,32,0,0,1,32,32v32Z" />
          <path d="M208,168H176V136a32,32,0,0,1,32-32,32,32,0,0,1,0,64Z" />
        </svg>
      );
    case "buildings":
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="16" y1="216" x2="240" y2="216" />
          <path d="M144,216V40a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8V216" />
          <path d="M224,216V104a8,8,0,0,0-8-8H144" />
          <line x1="64" y1="72" x2="96" y2="72" />
          <line x1="80" y1="136" x2="112" y2="136" />
          <line x1="64" y1="176" x2="96" y2="176" />
          <line x1="176" y1="176" x2="192" y2="176" />
          <line x1="176" y1="136" x2="192" y2="136" />
        </svg>
      );
    case "hardhat":
    default:
      return (
        <svg className="service-icon" width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="24" y="160" width="208" height="40" rx="8" />
          <path d="M104,160V48a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V160" />
          <path d="M216,160a88,88,0,0,0-64-84.56" />
          <path d="M104,75.44A88,88,0,0,0,40,160" />
        </svg>
      );
  }
}
