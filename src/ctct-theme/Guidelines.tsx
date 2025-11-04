import { List } from '@ctct-theme/List';
import { IconCircleCheck, IconCircleMinus } from './Icons';

interface GuidelinesProps extends React.ComponentPropsWithoutRef<'div'> {
  dos?: React.ReactNode[];
  donts?: React.ReactNode[];
}

const Title = ({ ...props }: React.ComponentPropsWithoutRef<'h1'>) => (
  <h3 className="text-lg font-semibold mb-2" {...props} />
);

const Guidelines = ({ dos, donts, ...props }: GuidelinesProps) => {
  return (
    <div className="theme-guidelines flex space-x-6" {...props}>
      <div className="w-1/2">
        <Title>When to use</Title>
        <List
          icon={
            <IconCircleCheck className="h-6 w-6 text-green-600 dark:text-green-400" />
          }
          items={dos}
        />
      </div>
      <div className="w-1/2">
        <Title>When not to use</Title>
        <List
          icon={
            <IconCircleMinus className="h-6 w-6 text-red-500 dark:text-red-400" />
          }
          items={donts}
        />
      </div>
    </div>
  );
};

export { Guidelines };
