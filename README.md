# Physical AI & Humanoid Robotics Book

This repository contains the source code and content for the "Physical AI & Humanoid Robotics" book, implemented as a Docusaurus documentation site.

## Project Status

The foundational content for the book has been established with all 4 modules and 16 chapters across these modules. The project includes:

- **Module 1: Foundations of Physical AI** (4 chapters completed)
- **Module 2: Humanoid Robot Design and Architecture** (4 chapters completed)
- **Module 3: Advanced Control Systems and AI** (4 chapters completed)
- **Module 4: Applications and Future Directions** (4 chapters completed)

Each chapter includes learning objectives, background, core concepts, practical examples, hands-on exercises, chapter summaries, additional resources, and discussion questions.

## Project Structure

```
my-physical-ai-book/
├── docs/
│   ├── module-1-foundations/           # Module 1: Foundations of Physical AI
│   ├── module-2-humanoid-design/       # Module 2: Humanoid Robot Design and Architecture
│   ├── module-3-advanced-control/      # Module 3: Advanced Control Systems and AI
│   └── module-4-applications/          # Module 4: Applications and Future Directions
├── src/
│   ├── components/                     # Custom Docusaurus components
│   │   ├── Exercise/
│   │   ├── InteractiveDemo/
│   │   └── ProgressTracker/
│   ├── css/                            # Custom styles
│   └── pages/                          # Custom pages
│       ├── index.tsx                   # Homepage
│       └── progress.js                 # Progress tracking page
├── static/                             # Static assets
│   ├── img/
│   │   ├── chapter-illustrations/      # Illustrations for chapters
│   │   └── ...                         # Other images
│   └── assets/
│       ├── exercises/                  # Exercise files
│       └── simulations/                # Simulation files
├── docusaurus.config.ts                # Docusaurus configuration
├── sidebars.ts                         # Navigation sidebar configuration
└── package.json                        # Project dependencies and scripts
```

## Running the Project

### Installation

```bash
npm install
```

### Local Development

```bash
npm start
```

This command starts a local development server and opens the book in your browser. Most changes are reflected live without restarting the server.

### Build

```bash
npm run build
```

This command generates static content into the `build` directory, which can be served using any static hosting service.

### Deployment

For GitHub Pages deployment:

```bash
GIT_USER=<Your GitHub username> USE_SSH=true npm run deploy
```

## Book Structure

The book is organized into four modules with 4 chapters each:

1. **Module 1: Foundations of Physical AI** - Understanding the intersection of AI and physical systems
2. **Module 2: Humanoid Robot Design and Architecture** - Learning about hardware and software architecture
3. **Module 3: Advanced Control Systems and AI** - Building sophisticated control systems
4. **Module 4: Applications and Future Directions** - Exploring real-world applications and future trends

Each chapter includes:
- Learning objectives
- Background and context
- Core concepts
- Practical examples
- Hands-on exercises
- Chapter summary
- Additional resources
- Discussion questions

## Custom Components

This project includes several custom Docusaurus components:

- **Exercise**: For hands-on activities that readers can complete
- **InteractiveDemo**: For showcasing interactive demonstrations
- **ProgressTracker**: For tracking learning progress through the modules

## Contributing

We welcome contributions to improve the book content or implementation. Please follow these steps:

1. Fork the repository
2. Create a new branch for your changes
3. Make your changes
4. Submit a pull request with a clear description of your changes

## License

This project is licensed under the MIT License - see the LICENSE file for details.