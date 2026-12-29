import type { SVGProps } from 'react';

export type IconName =
  | 'check'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevrons-left'
  | 'chevrons-right'
  | 'circle-user-round'
  | 'eye'
  | 'eye-off'
  | 'heart'
  | 'log-out'
  | 'mail'
  | 'mars'
  | 'menu'
  | 'paw-print'
  | 'pencil'
  | 'phone'
  | 'plus'
  | 'rotate-ccw'
  | 'search'
  | 'star'
  | 'trash-2'
  | 'upload'
  | 'user-round'
  | 'venus'
  | 'venus-and-mars'
  | 'x';

type IconProps = {
  name: IconName;
  size?: number;
} & Omit<SVGProps<SVGSVGElement>, 'name' | 'width' | 'height'>;

export default function Icon({
  name,
  size = 24,
  fill = 'none',
  strokeWidth = 2,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <use href={`/icons/sprite.svg#icon-${name}`} />
    </svg>
  );
}
