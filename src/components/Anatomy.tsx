import { Card, CardContent, CardHeader } from '@components/Card';
import { cn } from '@utils/cn';

interface AnatomyProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string;
}

const Anatomy = ({
  heading = 'Mobile and Desktop',
  className,
  children,
  ...props
}: AnatomyProps) => (
  <Card className={cn('[&+ol]:mt-6', className)} {...props}>
    <CardHeader>{heading}</CardHeader>
    <CardContent className="flex justify-around px-6 py-3">
      {children}
    </CardContent>
  </Card>
);

export { Anatomy };
