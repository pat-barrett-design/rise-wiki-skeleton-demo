function aliasPlugin(context, options) {
  return {
    name: 'alias-plugin',
    configureWebpack(config, isServer, utils) {
      return {
        resolve: {
          alias: {
            '@ctct-theme': '/src/ctct-theme',
            '@utils': '/src/utils',
          },
        },
      };
    },
  };
}

export default aliasPlugin;
