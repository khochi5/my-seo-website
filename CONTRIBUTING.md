# Contributing to My SEO Website

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

This project adheres to the Contributor Covenant [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature/fix
4. Make your changes
5. Push to your fork
6. Submit a pull request

## Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build
```

## Branch Naming

Please use descriptive branch names:
- `feature/description` - for new features
- `fix/description` - for bug fixes
- `docs/description` - for documentation updates
- `refactor/description` - for code refactoring

## Commit Messages

Follow conventional commit format:
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `style: format code`
- `refactor: restructure code`
- `test: add tests`
- `chore: update dependencies`

## Pull Request Process

1. Update README.md with any new features or changes
2. Ensure all tests pass and code is properly formatted
3. Fill out the pull request template
4. Request review from maintainers
5. Address any feedback or requested changes
6. Squash commits if needed before final merge

## Pull Request Guidelines

- Keep PRs focused on a single feature or fix
- Provide clear description of changes
- Link related issues
- Add tests for new functionality
- Ensure CI/CD checks pass
- Request review from maintainers

## Testing

Before submitting a PR, please:

1. Run type checking: `npm run type-check`
2. Run linting: `npm run lint`
3. Build the project: `npm run build`

## Reporting Bugs

When reporting bugs, please include:

- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)
- Screenshots or logs if applicable

## Suggesting Enhancements

When suggesting features:

- Use a clear and descriptive title
- Provide detailed description
- Explain the use case
- Provide examples if possible
- List similar features in other projects

## Questions?

Feel free to open an issue or contact the maintainers. We're here to help!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
