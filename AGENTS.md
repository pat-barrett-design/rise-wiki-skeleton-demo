# Rise Wiki - Agent Context

## Project Overview

The Rise Wiki is a developer-focused documentation site for the Rise ecosystem. It serves as the central knowledge base for developers to learn about:

- Rise platform architecture and conventions
- Individual Rise applications (Rise UI, Rise Adapter, Rise Gateway)
- Design system guidelines and components
- Coding standards for TypeScript and Java
- Development workflows and best practices
- Operational procedures and troubleshooting

This wiki is built with Docusaurus 3 and deployed to GitHub Pages.

## Repository Structure

```
rise-wiki/
├── docs/                      # Main documentation content
│   ├── applications/          # Application-specific docs
│   │   ├── rise-ui/          # Rise UI documentation
│   │   ├── rise-adapter/     # Rise Adapter documentation
│   │   └── rise-gateway/     # Rise Gateway documentation
│   ├── coding-standards/      # Coding standards and guidelines
│   │   ├── general/          # General coding practices
│   │   ├── typescript/       # TypeScript-specific standards
│   │   └── java/             # Java-specific standards
│   ├── design-system/         # Design system documentation
│   │   ├── getting-started/  # Getting started guides
│   │   ├── foundations/      # Design foundations
│   │   ├── components/       # Component documentation
│   │   ├── updates/          # Design system updates
│   │   └── resources/        # Additional resources
│   └── docs/                  # General documentation
│       ├── development/      # Development guides
│       ├── observability/    # Observability and monitoring
│       ├── deploying/        # Deployment guides
│       ├── troubleshooting/  # Troubleshooting guides
│       └── communication/    # Communication guidelines
├── src/                       # React components and custom pages
├── static/                    # Static assets (images, files)
├── plugins/                   # Custom Docusaurus plugins
├── docusaurus.config.ts       # Docusaurus configuration
├── sidebars.ts               # Sidebar configuration
└── package.json              # Dependencies and scripts
```

## Key Technologies

- **Docusaurus 3.8.1**: Static site generator for documentation
- **React 18**: UI framework
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Biome**: Fast linter and formatter
- **Husky**: Git hooks for pre-commit linting
- **Node 20.13.1**: JavaScript runtime

## Content Organization

### Documentation Structure

All documentation is written in Markdown (`.md`) or MDX (`.mdx`) format and organized into logical sections:

1. **Applications**: Documentation for each Rise application, including setup guides, architecture, and feature documentation
2. **Coding Standards**: Team conventions for code quality, naming, error handling, and language-specific practices
3. **Design System**: Complete design system documentation including components, foundations, and usage guidelines
4. **General Docs**: Cross-cutting concerns like development workflow, observability, deployment, and troubleshooting

### Navigation

The wiki uses a sidebar-based navigation system configured in `sidebars.ts`. Each major section has its own sidebar with auto-generated navigation based on the directory structure.

### Adding New Pages

To add a new documentation page:

1. Create a new `.md` or `.mdx` file in the appropriate directory under `docs/`
2. Add frontmatter to control page metadata:
   ```yaml
   ---
   title: Page Title
   sidebar_position: 1
   ---
   ```
3. The page will automatically appear in the sidebar based on its location
4. Use standard Markdown syntax with Docusaurus-specific features like admonitions

## Contributing Documentation

### Writing Style

- Use clear, concise language
- Include code examples where appropriate
- Use Docusaurus admonitions (`:::info`, `:::warning`, `:::tip`) for callouts
- Link to related documentation when relevant
- Keep content up-to-date with the current state of the Rise ecosystem

### Documentation Standards

- All code snippets should be properly formatted and syntax-highlighted
- Include practical examples, not just API references
- Document the "why" behind conventions, not just the "what"
- Update related documentation when making changes
- Test all code examples to ensure they work

## CI/CD Pipeline

The wiki uses Jenkins for continuous integration:

1. **Lint Stage**: Runs `npm run lint:fix` to check code quality with Biome
2. **Build Stage**: Runs `npm run build` for PR builds (validates the build works)
3. **Deploy Stage**: Runs `npm run deploy` for main branch (publishes to GitHub Pages)

The deployed wiki is available at: https://github.roving.com/pages/rise/rise-wiki/

## Common Tasks

### Adding Application Documentation

1. Create/update files in `docs/applications/<app-name>/`
2. Follow the pattern established by existing application docs
3. Include setup instructions, architecture overview, and troubleshooting tips
4. Link to the GitHub repository and any relevant external resources

### Updating Coding Standards

1. Edit or create files in `docs/coding-standards/`
2. Organize by language or category (general, typescript, java)
3. Include rationale for standards, not just rules
4. Provide examples of good and bad practices

### Documenting New Features

1. Determine which section the documentation belongs in
2. Create a new file or update an existing one
3. Follow the established structure and writing style
4. Add cross-references to related documentation
5. Update the sidebar configuration if adding new sections

## Search Functionality

The wiki includes a local search plugin that indexes all documentation. The search is automatically updated when content changes and supports:

- Full-text search across all documentation
- Highlighting of search terms on result pages
- Fast, client-side search with no backend required

## Design System Storybook

The wiki includes a link to the Rise Storybook in the navbar, providing direct access to interactive component documentation. This complements the written documentation with live examples.

## For AI Assistants

When working with the Rise Wiki:

- Always verify links and cross-references are correct
- Test any code examples you add to documentation
- Follow the established documentation patterns and structure
- Use conventional commits (e.g., `docs: Add new section on...`)
- Run linting before committing changes
- The wiki documents the current state of the Rise ecosystem - keep it accurate
