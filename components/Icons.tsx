/** The site's few icons: arrows, and the sun and moon of the theme button, on
 *  one 24-unit grid with one 1.6 stroke. Each is decorative (aria-hidden): the
 *  text beside it, or its button's label, carries the meaning. */

type IconProps = { className?: string };

function Svg({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ArrowRight({ className = "arrow" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowLeft({ className = "arrow" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </Svg>
  );
}

export function ArrowDown({ className = "arrow" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </Svg>
  );
}

export function ArrowUpRight({ className = "arrow" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 17L17 7M9 7h8v8" />
    </Svg>
  );
}

/** Shown in the light theme: the button turns the dark theme on. */
export function Moon({ className = "theme-icon theme-icon--moon" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </Svg>
  );
}

/** Shown in the dark theme: the button turns the light theme back on. */
export function Sun({ className = "theme-icon theme-icon--sun" }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </Svg>
  );
}

/** A link's words with its arrow held to the last word, so the arrow never
 *  wraps onto a line of its own. */
export function WithArrow({
  text,
  Icon = ArrowRight,
}: {
  text: string;
  Icon?: (props: IconProps) => React.JSX.Element;
}) {
  const cut = text.lastIndexOf(" ");
  const head = cut === -1 ? "" : text.slice(0, cut + 1);
  const last = cut === -1 ? text : text.slice(cut + 1);
  return (
    <>
      {head}
      <span className="nowrap">
        {last}
        <Icon />
      </span>
    </>
  );
}
