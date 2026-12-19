import type { ReactNode } from 'react';

export type IconProps = { className?: string };

export type IconType = (props: IconProps) => ReactNode;

function Line({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Solid({
  className,
  viewBox = '0 0 24 24',
  children
}: IconProps & { viewBox?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowIcon: IconType = props => (
  <Line {...props}>
    <path d="m6 17 5-5-5-5" />
    <path d="m13 17 5-5-5-5" />
  </Line>
);

export const ChevronDownIcon: IconType = props => (
  <Line {...props}>
    <path d="m6 9 6 6 6-6" />
  </Line>
);

export const ChevronLeftIcon: IconType = props => (
  <Line {...props}>
    <path d="m15 18-6-6 6-6" />
  </Line>
);

export const ChevronRightIcon: IconType = props => (
  <Line {...props}>
    <path d="m9 18 6-6-6-6" />
  </Line>
);

export const PlusIcon: IconType = props => (
  <Line {...props}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </Line>
);

export const CloseIcon: IconType = props => (
  <Line {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Line>
);

export const MenuIcon: IconType = props => (
  <Line {...props}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </Line>
);

export const CheckIcon: IconType = props => (
  <Line {...props}>
    <path d="M20 6 9 17l-5-5" />
  </Line>
);

export const MapPinIcon: IconType = props => (
  <Line {...props}>
    <path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </Line>
);

export const PhoneIcon: IconType = props => (
  <Line {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92" />
  </Line>
);

export const MailIcon: IconType = props => (
  <Line {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Line>
);

export const FileIcon: IconType = props => (
  <Line {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </Line>
);

export const StarIcon: IconType = props => (
  <Solid {...props}>
    <path d="m12 2 3.09 6.26 6.91 1.01-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
  </Solid>
);

export const WhatsAppIcon: IconType = props => (
  <Solid {...props}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.27-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41" />
  </Solid>
);

export const FacebookIcon: IconType = props => (
  <Solid {...props} viewBox="0 0 512 512">
    <path
      fillRule="evenodd"
      d="M480 257.35c0-123.7-100.3-224-224-224s-224 100.3-224 224c0 111.8 81.9 204.47 189 221.29V322.12h-56.89v-64.77H221V208c0-56.13 33.45-87.16 84.61-87.16 24.51 0 50.15 4.38 50.15 4.38v55.13H327.5c-27.81 0-36.51 17.26-36.51 35v42h62.12l-9.92 64.77H291v156.54c107.1-16.81 189-109.48 189-221.31"
    />
  </Solid>
);

export const InstagramIcon: IconType = props => (
  <Solid {...props} viewBox="0 0 512 512">
    <path d="M349.33 69.33a93.62 93.62 0 0 1 93.34 93.34v186.66a93.62 93.62 0 0 1-93.34 93.34H162.67a93.62 93.62 0 0 1-93.34-93.34V162.67a93.62 93.62 0 0 1 93.34-93.34zm0-37.33H162.67C90.8 32 32 90.8 32 162.67v186.66C32 421.2 90.8 480 162.67 480h186.66C421.2 480 480 421.2 480 349.33V162.67C480 90.8 421.2 32 349.33 32" />
    <path d="M377.33 162.67a28 28 0 1 1 28-28 27.94 27.94 0 0 1-28 28M256 181.33A74.67 74.67 0 1 1 181.33 256 74.75 74.75 0 0 1 256 181.33m0-37.33a112 112 0 1 0 112 112 112 112 0 0 0-112-112" />
  </Solid>
);

export function ExclamationMarks({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 64 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-8 12 30)">
        <path
          pathLength="1"
          d="M9 12c0-2 1.6-3 3-3s3 1 3 3l-1.2 20c-.1 1.4-3.5 1.4-3.6 0Z"
        />
        <circle pathLength="1" cx="12" cy="41" r="2.6" />
      </g>
      <g transform="rotate(10 32 24)">
        <path
          pathLength="1"
          d="M28.5 4c0-2.3 1.8-3.4 3.5-3.4s3.5 1.1 3.5 3.4l-1.4 23c-.1 1.6-4.1 1.6-4.2 0Z"
        />
        <circle pathLength="1" cx="32" cy="37" r="3" />
      </g>
      <g transform="rotate(26 52 30)">
        <path
          pathLength="1"
          d="M49 13c0-2 1.6-3 3-3s3 1 3 3l-1.2 19c-.1 1.4-3.5 1.4-3.6 0Z"
        />
        <circle pathLength="1" cx="52" cy="41" r="2.6" />
      </g>
    </svg>
  );
}

export function QuestionMarks({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 72 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-14 14 30)">
        <path
          pathLength="1"
          d="M7 20c0-5 3.5-8 7.5-8s7.5 3 7.5 7c0 5-6.5 5.5-6.5 11"
        />
        <circle pathLength="1" cx="15.5" cy="38" r="2.4" />
      </g>
      <g transform="rotate(6 36 26)">
        <path
          pathLength="1"
          d="M27 14c0-6.5 4.5-10 9.5-10S46 8 46 13c0 6.5-8.5 7-8.5 14"
        />
        <circle pathLength="1" cx="37.5" cy="36" r="2.8" />
      </g>
      <g transform="rotate(22 58 32)">
        <path
          pathLength="1"
          d="M51 22c0-5 3.5-8 7.5-8s7.5 3 7.5 7c0 5-6.5 5.5-6.5 11"
        />
        <circle pathLength="1" cx="59.5" cy="40" r="2.4" />
      </g>
    </svg>
  );
}

export function UnderlineScribble({ className }: IconProps) {
  return (
    <svg
      data-fx="scribble"
      viewBox="0 0 200 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path pathLength="1" d="M3 10c40-6 88-8 132-6 22 1 42 3 62 6" />
      <path pathLength="1" d="M22 14c38-4 82-5 124-3" />
    </svg>
  );
}

export function SkateboardIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 6c1.5 3 3.5 4 7 4h30c3.5 0 5.5-1 7-4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 10.5v1.5M34 10.5v1.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="14"
        cy="14.5"
        r="2.75"
        fill="var(--color-brand-yellow)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="34"
        cy="14.5"
        r="2.75"
        fill="var(--color-brand-yellow)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const doodleProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
} as const;

export function SkateboardDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 144 58"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path
          pathLength="1"
          d="M38 20h78c8 0 14-3.5 18-8.5 2.5-2 5.5 0 4 3-4.5 7-12 11.5-22 11.5H38c-10 0-17.5-4.5-22-11.5-1.5-3 1.5-5 4-3 4 5 10 8.5 18 8.5Z"
        />
        <path
          pathLength="1"
          d="M42 23h70"
          strokeWidth="1.8"
          strokeOpacity="0.45"
        />
      </g>
      <g strokeWidth="2.4">
        <path pathLength="1" d="M39 26h14l-3 5h-8Z" />
        <path pathLength="1" d="M44 31v3.5M48 31l-2 3.5" />
        <path pathLength="1" d="M101 26h14l-3 5h-8Z" />
        <path pathLength="1" d="M110 31v3.5M106 31l2 3.5" />
      </g>
      <g>
        <circle
          pathLength="1"
          cx="46"
          cy="43"
          r="8.5"
          stroke="var(--color-brand-yellow)"
        />
        <circle pathLength="1" cx="46" cy="43" r="3" strokeWidth="2.2" />
        <circle
          pathLength="1"
          cx="108"
          cy="43"
          r="8.5"
          stroke="var(--color-brand-yellow)"
        />
        <circle pathLength="1" cx="108" cy="43" r="3" strokeWidth="2.2" />
        <path
          pathLength="1"
          d="M4 27h10"
          strokeWidth="2.2"
          strokeOpacity="0.6"
        />
        <path
          pathLength="1"
          d="M7 35h12"
          strokeWidth="2.2"
          strokeOpacity="0.45"
        />
      </g>
    </svg>
  );
}

export function HelmetDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 68 60"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path
          pathLength="1"
          d="M10 38C7 22 16 8 35 8c17 0 25 11 25 23-7 0-16 0-23 2-6 2-8 7-15 8-6 1-11-1-12-3Z"
        />
        <path
          pathLength="1"
          d="M18 19c6-6 15-7 25-6"
          stroke="var(--color-brand-yellow)"
        />
      </g>
      <g strokeWidth="2.4">
        <circle pathLength="1" cx="25" cy="24" r="2.3" />
        <circle pathLength="1" cx="46" cy="22" r="2.3" />
      </g>
      <g strokeWidth="2.4">
        <path pathLength="1" d="M45 32 37 46 26 40" />
        <path pathLength="1" d="m37 46 4.5 6.5" />
        <circle
          pathLength="1"
          cx="42.5"
          cy="53.5"
          r="2"
          stroke="var(--color-brand-yellow)"
        />
      </g>
    </svg>
  );
}

export function QuarterPipeDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 116 56"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path pathLength="1" d="M6 48h104" />
        <path pathLength="1" d="M14 48c32 0 56-12 60-34" />
        <path pathLength="1" d="M77 14h27v34" />
      </g>
      <g>
        <path
          pathLength="1"
          d="M74 18v30"
          strokeWidth="2"
          strokeOpacity="0.45"
        />
        <path
          pathLength="1"
          d="M74 47 103 18"
          strokeWidth="1.8"
          strokeOpacity="0.35"
        />
        <circle
          pathLength="1"
          cx="74"
          cy="14"
          r="3.2"
          stroke="var(--color-brand-yellow)"
        />
      </g>
      <g strokeWidth="2.2">
        <path pathLength="1" d="m65 9-3-4" />
        <path pathLength="1" d="m74 7 1-3.5" />
      </g>
    </svg>
  );
}

export function SkateWheelDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="wheel-roll"
      viewBox="0 0 64 64"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="27" />
      <path
        d="M37.4 11.7A21 21 0 0 1 52.3 26.6"
        strokeWidth="2.4"
        strokeOpacity="0.7"
      />
      <path
        d="M26.6 52.3A21 21 0 0 1 11.7 37.4"
        strokeWidth="2.4"
        strokeOpacity="0.7"
      />
      <circle
        cx="32"
        cy="32"
        r="11"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.6"
      />
      <circle cx="32" cy="32" r="4.5" strokeWidth="2.4" />
      <g fill="var(--color-brand-yellow)" stroke="none">
        <circle cx="39.75" cy="32" r="1.2" />
        <circle cx="32" cy="39.75" r="1.2" />
        <circle cx="24.25" cy="32" r="1.2" />
        <circle cx="32" cy="24.25" r="1.2" />
      </g>
    </svg>
  );
}

export function ChalkArrowDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 96 44"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path pathLength="1" d="M6 12c20 18 50 20 80 8" />
        <path pathLength="1" d="m75 13 13 7-11 10" />
      </g>
    </svg>
  );
}

export function ReviewBubbleDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 56 50"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path
          pathLength="1"
          d="M19 36 9 44l3-11c-4-4-5-14 0-21 6-6 27-6 34 0 5 5 5 15 0 21-6 4-19 4-27 3Z"
        />
      </g>
      <g stroke="var(--color-brand-yellow)" strokeWidth="2.6">
        <path
          pathLength="1"
          d="M29 29.5c-5-4-8.5-6.5-8.5-10 0-3 2.5-5 5-5 1.8 0 2.9 1.1 3.5 2.5.6-1.4 1.7-2.5 3.5-2.5 2.5 0 5 2 5 5 0 3.5-3.5 6-8.5 10Z"
        />
      </g>
    </svg>
  );
}

export function OllieSparksDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="scribble"
      viewBox="0 0 56 48"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <path pathLength="1" d="M10 38c0-12 3-23 9-32" />
      <path
        pathLength="1"
        d="M19 40c7-12 15-21 27-29"
        stroke="var(--color-brand-yellow)"
        strokeWidth="3"
      />
      <path pathLength="1" d="M25 43c9-5 18-8 27-9" />
    </svg>
  );
}

export function ProgressionStepsDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 112 68"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path pathLength="1" d="M8 60h96" />
        <path pathLength="1" d="M18 60V49h26V38h26V27h26v33" />
        <path
          pathLength="1"
          d="M44 49v11"
          strokeWidth="1.8"
          strokeOpacity="0.35"
        />
        <path
          pathLength="1"
          d="M70 38v22"
          strokeWidth="1.8"
          strokeOpacity="0.35"
        />
      </g>
      <g stroke="var(--color-brand-yellow)">
        <path pathLength="1" d="M22 36c18-12 40-20 66-24" />
        <path pathLength="1" d="m79 7 11 5-8 8" />
      </g>
      <g strokeWidth="2.2" strokeOpacity="0.75">
        <path pathLength="1" d="m96 9 5-3" />
        <path pathLength="1" d="M98 16h6" />
      </g>
    </svg>
  );
}

export function TrafficConeDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 68 74"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path
          pathLength="1"
          d="M10 66h48c2 0 3-2 1-4l-5-4H14l-5 4c-2 2-1 4 1 4Z"
        />
        <path pathLength="1" d="M18 58 30 18c.5-2 7.5-2 8 0l12 40" />
      </g>
      <g stroke="var(--color-brand-yellow)" strokeWidth="2.6">
        <path pathLength="1" d="M26.4 30q7.6 2.5 15.2 0" />
        <path pathLength="1" d="M24.3 37q9.7 2.5 19.4 0" />
        <path pathLength="1" d="M21.9 45q12.1 2.5 24.2 0" />
        <path pathLength="1" d="M20.1 51q13.9 2.5 27.8 0" />
      </g>
      <g strokeWidth="2.2" strokeOpacity="0.75">
        <path pathLength="1" d="M16 14q18-12 36-2" />
        <path pathLength="1" d="m47 8 6 4-5 4" />
      </g>
    </svg>
  );
}

export function SkateSignDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="draw"
      viewBox="0 0 72 82"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g>
        <path
          pathLength="1"
          d="M33 9q3-3 6 0l22 22q3 3 0 6L39 59q-3 3-6 0L11 37q-3-3 0-6Z"
        />
        <path pathLength="1" d="M36 62v14" strokeWidth="2.6" />
        <path pathLength="1" d="M26 76h20" strokeWidth="2.6" />
      </g>
      <g stroke="var(--color-brand-yellow)" strokeWidth="2.2">
        <path
          pathLength="1"
          d="M34 15q2-2 4 0l17 17q2 2 0 4L38 53q-2 2-4 0L17 36q-2-2 0-4Z"
        />
      </g>
      <g transform="rotate(-12 36 34)">
        <path
          pathLength="1"
          d="M21 31c1.5 2.5 3 3 5.5 3h19c2.5 0 4-.5 5.5-3"
          strokeWidth="2.6"
        />
        <circle
          pathLength="1"
          cx="28"
          cy="38"
          r="2.2"
          stroke="var(--color-brand-yellow)"
          strokeWidth="2.2"
        />
        <circle
          pathLength="1"
          cx="44"
          cy="38"
          r="2.2"
          stroke="var(--color-brand-yellow)"
          strokeWidth="2.2"
        />
      </g>
    </svg>
  );
}

export function SkateToolDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="scribble"
      viewBox="0 0 76 76"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <path pathLength="1" d="M16 16h44v8H42v30h-8V24H16Z" />
      <path pathLength="1" d="M8 14a2 2 0 0 1 2-2h6v16h-6a2 2 0 0 1-2-2Z" />
      <path pathLength="1" d="M60 14h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6Z" />
      <path pathLength="1" d="M30 54h16v11a2 2 0 0 1-2 2H32a2 2 0 0 1-2-2Z" />
      <path
        pathLength="1"
        d="M12 12v16"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.4"
      />
      <path
        pathLength="1"
        d="M64 14v12"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.4"
      />
      <path
        pathLength="1"
        d="M30 60h16"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.4"
      />
      <path pathLength="1" d="M36 20h4M38 18v4" strokeWidth="2" />
    </svg>
  );
}

export function KickflipBoardDoodle({ className }: IconProps) {
  return (
    <svg
      data-fx="scribble"
      viewBox="0 0 120 74"
      className={className}
      {...doodleProps}
      aria-hidden="true"
    >
      <g transform="rotate(-10 60 38)">
        <path
          pathLength="1"
          d="M16 44c4-7 9-9 17-9h54c8 0 13 2 17 9"
          strokeWidth="3"
        />
        <path
          pathLength="1"
          d="M38 35v-6M33 29h10M82 35v-6M77 29h10"
          strokeWidth="2.4"
        />
        <path
          pathLength="1"
          d="M38 21.3a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4"
          stroke="var(--color-brand-yellow)"
          strokeWidth="2.6"
        />
        <path
          pathLength="1"
          d="M82 21.3a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4"
          stroke="var(--color-brand-yellow)"
          strokeWidth="2.6"
        />
      </g>
      <path
        pathLength="1"
        d="M45 14c7-9 23-9 30-1"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.4"
      />
      <path
        pathLength="1"
        d="m70 13 6 1-1-6"
        stroke="var(--color-brand-yellow)"
        strokeWidth="2.4"
      />
      <path
        pathLength="1"
        d="M75 56c-7 9-23 9-30 1"
        strokeWidth="2.4"
        strokeOpacity="0.8"
      />
      <path
        pathLength="1"
        d="m50 57-6-1 1 6"
        strokeWidth="2.4"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

export function HeaderBoard({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g data-fx="progress-sparks">
        <path
          d="m3 16 6-1.5M5 20.5h6.5M2 23.5l5.5-1"
          stroke="#111214"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="m3 16 6-1.5M5 20.5h6.5M2 23.5l5.5-1"
          stroke="var(--color-brand-yellow)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M19.5 14.5h5l-1.2 4h-2.6ZM43.5 14.5h5l-1.2 4h-2.6Z"
        fill="#c7c3b8"
        stroke="#111214"
        strokeWidth="1.8"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <g data-fx="progress-wheel">
        <circle
          cx="22"
          cy="20.5"
          r="3.2"
          fill="var(--color-brand-yellow)"
          stroke="#111214"
          strokeWidth="2.2"
          paintOrder="stroke"
        />
        <circle cx="22" cy="18.6" r="0.85" fill="#111214" />
        <circle
          cx="22"
          cy="20.5"
          r="0.95"
          fill="#f7f4ec"
          stroke="#111214"
          strokeWidth="0.7"
        />
      </g>
      <g data-fx="progress-wheel">
        <circle
          cx="46"
          cy="20.5"
          r="3.2"
          fill="var(--color-brand-yellow)"
          stroke="#111214"
          strokeWidth="2.2"
          paintOrder="stroke"
        />
        <circle cx="46" cy="18.6" r="0.85" fill="#111214" />
        <circle
          cx="46"
          cy="20.5"
          r="0.95"
          fill="#f7f4ec"
          stroke="#111214"
          strokeWidth="0.7"
        />
      </g>
      <path
        d="M20 10h28c2.6 0 4.6-1.4 6.2-3.4a2.2 2.2 0 0 1 3.2 3c-2.2 2.8-5.4 5-9.4 5H20c-4 0-7.2-2.2-9.4-5a2.2 2.2 0 0 1 3.2-3C15.4 8.6 17.4 10 20 10Z"
        fill="#f7f4ec"
        stroke="#111214"
        strokeWidth="2.4"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        d="M25 12.2h18"
        stroke="var(--color-brand-yellow)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
