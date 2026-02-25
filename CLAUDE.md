# Rise Wiki - Development Instructions

> **Note**: For project context and content guidelines, see `AGENTS.md`. This file focuses on development commands and workflows.

## Quick Reference

### Essential Commands

```bash
npm ci                  # Install dependencies (preferred over npm install)
npm start              # Start dev server on http://localhost:3333
npm run build          # Build static site (note: currently has issues)
npm run lint:fix       # Lint and auto-fix with Biome
npm run typecheck      # Type check TypeScript files
npm run serve          # Serve production build locally
```

## Prerequisites

- **Node Version**: v20.13.1 (specified in `.nvmrc`)
- **Package Manager**: npm (uses `package-lock.json`)

## Local Development

### Initial Setup

```bash
cd /Users/mmaynes/ctct/assistant/repos/rise-wiki
npm ci  # Use ci for clean install from lock file
```

### Running the Dev Server

```bash
npm start
```

This command:
- Starts a local development server at http://localhost:3333
- Opens a browser window automatically
- Provides hot module reloading for most changes
- No need to restart for content updates

### Making Documentation Changes

1. Edit `.md` or `.mdx` files in the `docs/` directory
2. Changes appear automatically in the dev server
3. Check the browser for any rendering errors
4. Verify navigation and links work correctly

## Testing Your Changes

### Linting

The project uses [Biome](https://biomejs.dev/) for fast linting and formatting:

```bash
npm run lint:fix  # Auto-fix linting issues
```

**IMPORTANT**: Always run linting before committing. The pre-commit hook will run `npm run lint:staged` automatically, but it won't auto-fix. Run `lint:fix` first to avoid commit rejections.

### Type Checking

```bash
npm run typecheck  # Runs TypeScript compiler check
```

This validates TypeScript files without building. Useful for catching type errors quickly.

### Build Verification

```bash
npm run build
```

**Note**: As of 2026-02-25, the build currently fails due to an issue in `/docs/infrastructure/common-operations`. The error is:
```
ReferenceError: env is not defined
```

This is a pre-existing issue unrelated to most documentation changes. The dev server (`npm start`) still works correctly. The CI pipeline handles this appropriately.

To serve a built site locally (if build succeeds):
```bash
npm run serve
```

## Adding New Pages

### File Structure

Create `.md` or `.mdx` files in the appropriate directory:

```
docs/
├── applications/       # App-specific docs
├── coding-standards/   # Standards and conventions
├── design-system/      # Design system docs
└── docs/              # General documentation
```

### Page Frontmatter

Add frontmatter at the top of each page:

```markdown
---
title: Page Title
sidebar_position: 1
sidebar_label: Short Label (optional)
---

Your content here...
```

### Sidebar Configuration

Sidebars are mostly auto-generated from the directory structure, but you can customize them in `sidebars.ts` if needed.

## Markdown Features

### Standard Markdown

All standard Markdown syntax is supported:
- Headers, lists, code blocks, tables
- Links and images
- Emphasis and strong text

### Docusaurus Extensions

#### Admonitions

```markdown
:::info
Information callout
:::

:::warning
Warning callout
:::

:::tip
Tip callout
:::

:::danger
Danger callout
:::
```

#### Code Blocks with Syntax Highlighting

```markdown
​```typescript
const example: string = "Hello World";
​```

​```java
public class Example {
    // Java code here
}
​```
```

#### Links

```markdown
[External link](https://example.com)
[Internal link](../other-page)
[Doc link](../applications/rise-ui/index.md)
```

## Git Workflow

### Commit Messages

Follow [conventional commits](https://www.conventionalcommits.org/) format:

```bash
git commit -m "docs: Add troubleshooting guide for common issues"
git commit -m "fix: Correct broken links in design system docs"
git commit -m "feat: Add new section on deployment procedures"
```

Common prefixes for wiki changes:
- `docs:` - Documentation updates (most common)
- `fix:` - Bug fixes (broken links, rendering issues)
- `feat:` - New features or sections
- `chore:` - Maintenance tasks (dependency updates)

### Pre-commit Hook

Husky runs `npm run lint:staged` before each commit. This will:
- Lint staged files only
- Fail the commit if linting errors are found
- **Note**: It does NOT auto-fix - run `npm run lint:fix` first

### Branch Naming

Use the JIRA ticket number:
```bash
git checkout -b CPD-12345
```

## Configuration Files

### docusaurus.config.ts

Main Docusaurus configuration:
- Site metadata (title, URL, etc.)
- Theme configuration
- Plugin configuration
- Navigation bar and footer
- Search settings

### sidebars.ts

Defines the sidebar structure for different sections:
- `riseDesignSystemSidebar` - Design system docs
- `codingStandardsSidebar` - Coding standards
- `riseUiSidebar`, `riseAdapterSidebar`, `riseGatewaySidebar` - Application docs
- Mostly uses `autogenerated` to build from directory structure

### biome.jsonc

Biome linter/formatter configuration. Handles:
- Code formatting (replaces Prettier)
- Linting rules
- Import sorting

## Troubleshooting

### Dev Server Won't Start

1. Check Node version: `node --version` (should be v20.13.1)
2. Clear cache: `npm run clear`
3. Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`
4. Check for port conflicts on 3333

### Build Fails

As of 2026-02-25, builds fail due to an issue in existing documentation. If you encounter build errors:

1. Check if the error is in your new content or pre-existing
2. The dev server still works for testing your changes
3. The CI pipeline will run the same checks
4. Fix any errors in your content, pre-existing errors can be addressed separately

### Linting Errors

```bash
npm run lint:fix  # Auto-fix most issues
```

If errors persist:
- Check the Biome output for specific issues
- Refer to `biome.jsonc` for configuration
- Some issues may require manual fixes

### Type Errors

```bash
npm run typecheck  # See all type errors
```

Common causes:
- Missing imports in `.tsx` files
- Incorrect prop types in React components
- TypeScript configuration in `tsconfig.json`

### Broken Links

The build process catches broken internal links. To fix:
1. Check the build output for the broken link path
2. Verify the target file exists
3. Update the link path (relative paths are relative to current file)
4. Consider using Docusaurus doc IDs for more robust linking

## CI Pipeline (Jenkinsfile)

The Jenkins pipeline runs:

1. **Lint**: `npm run lint:fix` (must pass)
2. **Build**: `npm run build` (for PRs)
3. **Deploy**: `npm run deploy` (main branch only)

Deployment publishes to GitHub Pages at:
https://github.roving.com/pages/rise/rise-wiki/

## Common Issues

### Build Error: "env is not defined"

This is a known issue in the infrastructure documentation. It does not affect the dev server or most documentation changes. Work can continue using `npm start` for testing.

### Port 3333 Already in Use

If the dev server fails to start:
```bash
# Find and kill the process using port 3333
lsof -ti:3333 | xargs kill -9
npm start
```

### Browserslist Warning

The "browsers data is 9 months old" warning can be ignored or fixed with:
```bash
npx update-browserslist-db@latest
```

This is a non-blocking warning about browser compatibility data.

## Best Practices

1. **Always run `npm ci`** instead of `npm install` for consistent dependencies
2. **Test in dev server** before committing
3. **Run `npm run lint:fix`** before committing to avoid pre-commit hook failures
4. **Check for broken links** by reviewing build output
5. **Use conventional commits** for clear change history
6. **Keep dependencies updated** (check for security vulnerabilities)
7. **Test on different pages** to ensure navigation works correctly

## Resources

- [Docusaurus Documentation](https://docusaurus.io/)
- [Biome Documentation](https://biomejs.dev/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Markdown Guide](https://www.markdownguide.org/)
