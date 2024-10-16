import { Card, CardContent, CardHeader } from '@components/Card';
import { cn } from '@utils/cn';

interface ExhibitProps extends React.ComponentPropsWithoutRef<'div'> {
  heading?: string;
}

const Exhibit = ({ heading, className, children, ...props }: ExhibitProps) => (
  <Card className={cn('[&+ol]:mt-6', className)} {...props}>
    {heading && <CardHeader>{heading}</CardHeader>}
    <CardContent className="flex justify-around px-6 py-3">
      {children}
    </CardContent>
  </Card>
);

export { Exhibit };
