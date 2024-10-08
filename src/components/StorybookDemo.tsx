import { Card, CardContent, CardHeader } from '@components/Card';

interface StorybookDemoProps extends React.HTMLAttributes<HTMLDivElement> {
  storyId?: string;
  header?: string | React.ReactNode;
  iframeHeight?: string;
}

const STORYBOOK_URL =
  'https://rise-storybook.qa.qed.ctct.io/iframe.html?viewMode=story&id=';

const StorybookDemo = ({
  storyId,
  header,
  iframeHeight,
  ...props
}: StorybookDemoProps) => {
  const url = `${STORYBOOK_URL}${storyId}`;
  return (
    <Card>
      <CardHeader>{header}</CardHeader>
      <CardContent className="px-1">
        <iframe
          src={url}
          className="w-full"
          style={{ height: iframeHeight }}
          {...props}
        />
      </CardContent>
    </Card>
  );
};

export { StorybookDemo };
