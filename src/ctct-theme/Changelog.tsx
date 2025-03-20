import { List } from './List';

const url = 'https://github.roving.com/rise/rise-ui/releases/tag';

const ReleaseTitle = ({ release }: { release: string }) => {
  const title = release ? (
    <a href={`${url}/${release}`}>{`v${release}`}</a>
  ) : (
    'Unreleased'
  );

  return <h3 className="text-base font-semibold mb-2">{title}</h3>;
};

type ReleaseData = {
  release?: string;
  changes: string[];
};

interface ChangelogProps extends React.ComponentPropsWithoutRef<'div'> {
  releases: ReleaseData[];
}

const Changelog = ({ releases, ...props }: ChangelogProps) => (
  <div {...props}>
    {releases.map(({ release, changes }) => {
      return (
        <div key={release} className="[&+&]:mt-5">
          <ReleaseTitle release={release} />
          <List items={changes} />
        </div>
      );
    })}
  </div>
);

export { Changelog };
