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
      strokeWidth="2.5"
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
      strokeWidth="2.5"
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
