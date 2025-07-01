import { MetaButtonLink } from './MetaButtonLink';

const figmaUrl =
  'https://www.figma.com/design/sQTQoPOMEnfWOJbJgEhkgv/Rise-Design-System?node-id=4875-87539';

const FigmaLink = ({
  node,
}: { node: string } & React.ComponentPropsWithoutRef<'a'>) => {
  const href = `${figmaUrl}&node-id=${node}`;
  return (
    <MetaButtonLink kind="figma" href={href}>
      Figma
    </MetaButtonLink>
  );
};

export { FigmaLink };
