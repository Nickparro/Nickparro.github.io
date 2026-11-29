const base = { viewBox: '0 0 24 24', width: 22, height: 22, 'aria-hidden': true, focusable: false };
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Play = (p) => <svg {...base} {...p}><path d="M8 5.2v13.6L19 12z" fill="currentColor" /></svg>;
export const Info = (p) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" {...stroke} /><path d="M12 11v6M12 7.5v.1" {...stroke} /></svg>;
export const Search = (p) => <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" {...stroke} /><path d="m16 16 4.5 4.5" {...stroke} /></svg>;
export const Close = (p) => <svg {...base} {...p}><path d="M5 5l14 14M19 5L5 19" {...stroke} /></svg>;
export const ChevL = (p) => <svg {...base} {...p}><path d="M15 5l-7 7 7 7" {...stroke} /></svg>;
export const ChevR = (p) => <svg {...base} {...p}><path d="M9 5l7 7-7 7" {...stroke} /></svg>;
export const ChevD = (p) => <svg {...base} {...p}><path d="M5 9l7 7 7-7" {...stroke} /></svg>;
export const External = (p) => <svg {...base} {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" {...stroke} /></svg>;
export const Download = (p) => <svg {...base} {...p}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" {...stroke} /></svg>;
export const Mail = (p) => <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" {...stroke} /><path d="m4 7 8 6 8-6" {...stroke} /></svg>;
export const Linkedin = (p) => <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="3" {...stroke} /><path d="M8 10.5V16M8 7.8v.1M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16" {...stroke} /></svg>;
export const Github = (p) => <svg {...base} {...p}><path d="M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.6-.3 5.3-1.3 5.3-5.800a4.500 4.500 0 0 0-1.200-3.100 4.200 4.200 0 0 0-.1-3.100s-1-.3-3.300 1.200a11.400 11.400 0 0 0-6 0C6.800 3.200 5.800 3.500 5.800 3.500a4.200 4.200 0 0 0-.1 3.100A4.500 4.500 0 0 0 4.500 9.700c0 4.500 2.700 5.500 5.300 5.800a2.800 2.800 0 0 0-.8 2.200V21" {...stroke} /></svg>;
export const Itch = (p) => <svg {...base} {...p}><path d="M4 8 6 4h12l2 4v2a2.500 2.500 0 0 1-5 0 2.500 2.500 0 0 1-3 0 2.500 2.500 0 0 1-3 0 2.500 2.500 0 0 1-5 0zM6 12v7h12v-7M10 14h4" {...stroke} /></svg>;
export const Globe = (p) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" {...stroke} /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" {...stroke} /></svg>;

export const linkIcon = { linkedin: Linkedin, github: Github, itch: Itch };
