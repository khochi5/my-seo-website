# My SEO Website

A modern, SEO-optimized website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ⚡ Built with [Next.js](https://nextjs.org/) for optimal performance
- 🎨 Styled with [Tailwind CSS](https://tailwindcss.com/)
- 📝 Full TypeScript support
- 🗄️ Database integration with Prisma
- 🔍 SEO-friendly architecture
- 📦 Component-based architecture

## Prerequisites

- Node.js 18+ or [Bun](https://bun.sh/)
- npm, yarn, pnpm, or bun package manager

## Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/my-seo-website.git
cd my-seo-website

# Install dependencies
npm install
# or
bun install
```

### Development

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
npm run start
# or
bun run build
bun start
```

## Project Structure

```
├── src/                  # Application source code
├── public/              # Static assets
├── prisma/             # Database schema
├── components.json     # Component library config
├── next.config.ts      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
└── tailwind.config.ts  # Tailwind CSS configuration
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL=your_database_url

# API Keys
NEXT_PUBLIC_API_URL=your_api_url
```

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for more details.

## Code of Conduct

This project adheres to the Contributor Covenant Code of Conduct. By participating, you are expected to uphold this code.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, open an issue on GitHub or contact the maintainers.

## Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
