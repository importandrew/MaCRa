import { SVGProps } from 'react';
import { JSX } from 'react/jsx-runtime';

// TimeIcon: an hourglass, for adding time to a table.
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
      <path d="M6.5 3.5h11M6.5 20.5h11" />
      <path d="M7.5 3.5c0 3.4 2 5.6 4.5 6.8 2.5-1.2 4.5-3.4 4.5-6.8" />
      <path d="M7.5 20.5c0-3.4 2-5.6 4.5-6.8 2.5 1.2 4.5 3.4 4.5 6.8" />
    </svg>
  );
};
