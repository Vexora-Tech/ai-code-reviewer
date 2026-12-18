/* Small inline SVG icon set (stroke style, currentColor) so the UI
   needs no icon-font CDN. Each accepts a className for sizing/colour. */

function baseProps(className) {
  return {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
}

export function CodeIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function SparklesIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
    </svg>
  );
}

export function GaugeIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M12 15l3.5-3.5" />
      <path d="M20.2 15a8.5 8.5 0 1 0-16.4 0" />
    </svg>
  );
}

export function BugIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M8 2v3M16 2v3M12 5a5 5 0 0 1 5 5v4a5 5 0 0 1-10 0v-4a5 5 0 0 1 5-5z" />
      <path d="M12 5v14M4 10H2M22 10h-2M4.5 17L3 19M19.5 17L21 19M4 6L2.5 4M20 6l1.5-2" />
    </svg>
  );
}

export function ListChecksIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M3 6l2 2 4-4M3 13l2 2 4-4M3 20l2 2 4-4" />
      <path d="M13 6h8M13 13h8M13 20h8" />
    </svg>
  );
}

export function LightbulbIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M9 18h6M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4" }) {
  return (
    <svg {...baseProps(className)}>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }) {
  return (
    <svg {...baseProps(className)}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function TrashIcon({ className = "h-4 w-4" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    </svg>
  );
}

export function AlertIcon({ className = "h-5 w-5" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg {...baseProps(className)}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
