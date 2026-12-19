import { SVGProps } from 'react';
import { JSX } from 'react/jsx-runtime';

// SubstituteIcon: a person and two opposite arrows, for seating a
// substitute at a table. The head and shoulders are close together and the
// arrows sit beside them, compactly.
export const SubstituteIcon = (
  props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>
) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <circle cx="8.5" cy="8" r="2.5" />
      <path d="M4 18.5C4 16 6 14 8.5 14s4.5 2 4.5 4.5" />
      <path d="M15 9.5h5m0 0-1.8-1.8M20 9.5l-1.8 1.8" />
      <path d="M20 14.5h-5m0 0 1.8-1.8M15 14.5l1.8 1.8" />
    </svg>
  );
};
