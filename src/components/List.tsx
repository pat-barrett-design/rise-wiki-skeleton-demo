import { cn } from '@utils/cn';
import Markdown from 'react-markdown';

interface ListProps
  extends React.HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  as?: 'ul' | 'ol';
  icon?: React.ReactNode;
  items: React.ReactNode[];
}

const List = ({
  as = 'ul',
  icon,
  items,
  className,
  children,
  ...props
}: ListProps) => {
  const Comp = as;
  const isNumbered = as === 'ol';

  return (
    <Comp className={cn('flex flex-col gap-y-1', className)} {...props}>
      {items.map((item, index) => (
        <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-x-2">
          {isNumbered ? (
            <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-[#65abff] ring-2 ring-sky-200 text-white text-xs font-semibold">
              {index + 1}
            </span>
          ) : (
            icon && icon
          )}
          {typeof item === 'string' ? <Markdown>{item}</Markdown> : item}
        </li>
      ))}
    </Comp>
  );
};

export { List };
