import Markdown from 'react-markdown';
import { List } from '@components/List';

interface NumberedListProps extends React.HTMLAttributes<HTMLOListElement> {
  items: React.ReactNode[];
}

const NumberedList = ({ items, ...props }: NumberedListProps) => (
  <List as="ol" items={items} className="[&>li]:items-center" {...props} />
);

export { NumberedList };
