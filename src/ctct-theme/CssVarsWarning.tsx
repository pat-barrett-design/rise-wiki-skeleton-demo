import { Codename } from '@ctct-theme/index';

const CssVarsWarning = ({ name }: { name: string }) => {
  return (
    <>
      All of the CSS variables for{' '}
      {<Codename className="text-sm">{name}</Codename>} are based on other
      components. Changing the global variable(s) for these will affect&nbsp;
      <em>all</em> components that use the same global variable(s).
    </>
  );
};

export { CssVarsWarning };
