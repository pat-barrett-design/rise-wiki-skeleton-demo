# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Node

We use node v20.13.1.

### Installation

```
$ npm ci
```

### Local Development

```
$ npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Serve

```
$ npm run serve
```

### Linting

```
$ npm run lint:fix
```

Linting is done via [biome](https://biomejs.dev/).

### Conventional Commits

Commit messages must adhere to the [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/) format.

### Pre-commit Hook

We use [husky](https://typicode.github.io/husky/) to automatically lint (but not fix) staged files before writing a commit.
