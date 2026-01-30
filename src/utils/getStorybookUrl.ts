function getStorybookUrl() {
  return process.env.NODE_ENV === 'development'
    ? 'http://localhost:6006'
    : 'https://rise-storybook.qa.rise.ctct.io';
}

export { getStorybookUrl };
