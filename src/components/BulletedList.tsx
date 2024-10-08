import { List } from '@components/List';
import type { ReactNode, SVGProps } from 'react';
import Markdown from 'react-markdown';

function Bullet(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <title>bullet</title>
      <path
        fill="currentColor"
        d="m7 6l-.112.006a1 1 0 0 0-.669 1.619L9.72 12l-3.5 4.375A1 1 0 0 0 7 18h6a1 1 0 0 0 .78-.375l4-5a1 1 0 0 0 0-1.25l-4-5A1 1 0 0 0 13 6z"
      />
    </svg>
  );
}

interface NumberedListProps extends React.HTMLAttributes<HTMLOListElement> {
  items: ReactNode[];
}

const BulletedList = ({ items, ...props }: NumberedListProps) => (
  <List
    icon={<Bullet className="w-5 h-5 justify-self-center text-neutral-500" />}
    items={items}
    className="[&>li]:items-center"
    {...props}
  />
);

export { BulletedList };
