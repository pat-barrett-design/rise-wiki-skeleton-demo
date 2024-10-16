import Markdown from 'react-markdown';

function checkForMd(data) {
  return typeof data === 'string' ? <Markdown>{data}</Markdown> : data;
}

export { checkForMd };
