function aliasPlugin(context, options) {
  return {
    name: 'alias-plugin',
    configureWebpack(config, isServer, utils) {
      return {
        resolve: {
          alias: {
            '@components': '/src/components',
            '@utils': '/src/utils',
          },
        },
      };
    },
  };
}

export default aliasPlugin;
