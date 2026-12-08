export interface NavItem {
  to: string;
  label: string;
  strokeWidth: number;
  /** Icoongrootte in het mobiele menu en in de zijbalk (Tailwind-klassen, zoals het origineel). */
  mobileSize: string;
  desktopSize: string;
  paths: { d: string; linejoin?: boolean }[];
  /** Extra klassen voor het label in de zijbalk (bijv. kleiner voor een lang woord). */
  labelClass?: string;
  /** Ook actief op pagina's hieronder (bijv. /videos/… voor de homepage met video's). */
  section?: string;
  /** Toon het logo-icoon (public/logo-mark.svg) in plaats van paths. */
  logo?: boolean;
}

// Heroicons (outline), identiek aan het origineel.
export const navItems: NavItem[] = [
  {
    to: "/",
    label: "Video's",
    section: "/videos",
    strokeWidth: 1.2,
    mobileSize: "w-8 h-8",
    desktopSize: "w-8 h-8",
    paths: [
      {
        d: "M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z",
      },
    ],
  },
  {
    to: "/animaties",
    label: "Animaties",
    strokeWidth: 1.5,
    mobileSize: "w-7 h-7",
    desktopSize: "w-7 h-7",
    paths: [
      {
        d: "M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
        linejoin: true,
      },
    ],
  },
  {
    to: "/fotos",
    label: "Foto's",
    strokeWidth: 1.2,
    mobileSize: "w-8 h-8",
    desktopSize: "w-9 h-9",
    paths: [
      {
        d: "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z",
        linejoin: true,
      },
      {
        d: "M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z",
        linejoin: true,
      },
    ],
  },
  {
    to: "/postproducties",
    label: "Postproducties",
    strokeWidth: 0,
    mobileSize: "w-10 h-8",
    desktopSize: "w-11 h-8",
    paths: [],
    logo: true,
    labelClass: "text-base",
  },
  {
    to: "/over-mij",
    label: "Over mij",
    strokeWidth: 1.2,
    mobileSize: "w-8 h-8",
    desktopSize: "w-8 h-8",
    paths: [
      {
        d: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
        linejoin: true,
      },
    ],
  },
];
