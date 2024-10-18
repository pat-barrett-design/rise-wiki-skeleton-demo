import { Slot } from '@radix-ui/react-slot';
import { checkForMd } from '@utils/checkForMd';
import { cn } from '@utils/cn';

function BadgeIcon(props: React.SVGProps<SVGSVGElement>) {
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

interface ListItemProps extends React.ComponentPropsWithoutRef<'li'> {
  bullet?: React.ReactNode;
}

const ListItem = ({ bullet, children, className, ...props }: ListItemProps) => {
  const styles = 'grid grid-cols-[1.5rem_1fr] gap-x-2 [&_ul]:mt-2';
  const Bullet = bullet ?? (
    <BadgeIcon className="w-5 h-5 justify-self-center text-neutral-500" />
  );

  return (
    <li className={cn(styles, className)} {...props}>
      <div className="h-[1.5rem] flex justify-center items-center">
        {Bullet}
      </div>
      <div>{checkForMd(children)}</div>
    </li>
  );
};

type ListItems = React.ReactNode[];

interface ListProps extends React.ComponentPropsWithoutRef<'ul'> {
  as?: 'ul' | 'ol';
  icon?: React.ReactNode | ((num?: number) => React.ReactNode);
  items?: ListItems;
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

  const ListContent = (items: ListItems) =>
    items.map((item, index) => (
      <ListItem
        key={index}
        bullet={typeof icon === 'function' ? icon(index) : icon}
      >
        {item}
      </ListItem>
    ));

  return (
    <Slot {...props}>
      <Comp
        className={cn(
          'ctct-list flex flex-col gap-y-1 [&.ctct-list]:ml-0 [&.ctct-list]:list-none',
          className,
        )}
      >
        {items ? ListContent(items) : children}
      </Comp>
    </Slot>
  );
};

const BulletedList = ({ items, ...props }: Omit<ListProps, 'as' | 'icon'>) => (
  <List as="ul" items={items} {...props} />
);

const NumberBullet = ({
  num,
  className,
  ...props
}: { num?: number } & React.ComponentPropsWithoutRef<'span'>) => {
  const styles = `
    inline-flex items-center justify-center 
    h-5 w-5 rounded-full 
    bg-[#65abff] dark:bg-sky-700 ring-2 ring-sky-200 dark:ring-sky-500
    text-white text-xs font-semibold
  `;

  return (
    <span className={cn(styles, className)} {...props}>
      {num !== undefined ? num + 1 : null}
    </span>
  );
};

const NumberedList = ({ items, ...props }: Omit<ListProps, 'as' | 'icon'>) => {
  return (
    <List
      as="ol"
      icon={(num) => <NumberBullet num={num} />}
      items={items}
      {...props}
    />
  );
};

export { BadgeIcon, BulletedList, List, ListItem, NumberedList };
