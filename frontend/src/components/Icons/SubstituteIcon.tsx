import { SVGProps } from 'react';
import { JSX } from 'react/jsx-runtime';

// SubstituteIcon: a person and two opposite arrows, for seating a
// substitute at a table.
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
      <circle cx="8" cy="7" r="2.5" />
      <path d="M3.5 19c0-2.8 2-5 4.5-5s4.5 2.2 4.5 5" />
      <path d="M14.5 8.5h6m0 0-2-2m2 2-2 2" />
      <path d="M20.5 15.5h-6m0 0 2-2m-2 2 2 2" />
    </svg>
  );
};
