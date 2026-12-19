import { SVGProps } from 'react';
import { JSX } from 'react/jsx-runtime';

// TimeIcon: an hourglass, for adding time to a table. It is compact: the
// top and bottom bars are close to the bulbs they close.
export const TimeIcon = (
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
      <path d="M8 5.5h8M8 18.5h8" />
      <path d="M8.5 5.5c0 2.6 1.4 4.6 3.5 5.8 2.1-1.2 3.5-3.2 3.5-5.8" />
      <path d="M8.5 18.5c0-2.6 1.4-4.6 3.5-5.8 2.1 1.2 3.5 3.2 3.5 5.8" />
    </svg>
  );
};
