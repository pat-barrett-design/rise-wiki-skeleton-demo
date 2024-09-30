import { Card, CardContent, CardHeader } from '@components/Card';

interface StorybookDemoProps extends React.HTMLAttributes<HTMLDivElement> {
  storyId?: string;
  header?: string | React.ReactNode;
  iframeHeight?: string;
}

const StorybookDemo = ({ storyId, header, iframeHeight, ...props }: StorybookDemoProps) => {
  const url = `http://localhost:6006/iframe.html?viewMode=story&id=${storyId}`;
  return (
    <Card>
      <CardHeader>{header}</CardHeader>
      <CardContent className="px-1">
        <iframe src={url} className="w-full" style={{ height: iframeHeight }} {...props}></iframe>
      </CardContent>
    </Card>
  );
};

export { StorybookDemo };
