import { List } from '@components/List';
import type { ReactNode } from 'react';
import { IconCircleCheck, IconCircleMinus } from './Icons';

interface GuidelinesProps extends React.HTMLAttributes<HTMLDivElement> {
  dos?: ReactNode[];
  donts?: ReactNode[];
}

const Title = ({ ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className="text-lg font-semibold mb-2" {...props} />
);

const Guidelines = ({ dos, donts, ...props }: GuidelinesProps) => {
  return (
    <div className="flex space-x-6" {...props}>
      <div className="w-1/2">
        <Title>When to use</Title>
        <List
          icon={<IconCircleCheck className="h-6 w-6 text-green-600" />}
          items={dos}
        />
      </div>
      <div className="w-1/2">
        <Title>When not to use</Title>
        <List
          icon={<IconCircleMinus className="h-6 w-6 text-red-500" />}
          items={donts}
        />
      </div>
    </div>
  );
};

export { Guidelines };
