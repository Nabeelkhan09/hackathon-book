# Quickstart Guide: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-book | **Date**: 2025-01-08

This guide will help you get the Physical AI & Humanoid Robotics book project up and running quickly.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.0 or higher
- **npm** or **yarn**: Package managers that come with Node.js
- **Git**: For version control

## Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-physical-ai-book
   ```

2. **Install dependencies**
   ```bash
   npm install
   # OR
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # OR
   yarn start
   ```

   This command starts a local development server and opens the book in your browser. Most changes are reflected live without restarting the server.

4. **Build for production**
   ```bash
   npm run build
   # OR
   yarn build
   ```

   This command generates static content into the `build` directory, which can be served using any static hosting service.

## Project Structure

The main files and directories you'll work with:

- `docs/` - Contains all book content organized by modules and chapters
- `src/` - Custom React components and pages
- `static/` - Static assets like images, downloadable files, etc.
- `docusaurus.config.js` - Main configuration file for the site
- `sidebars.js` - Defines the navigation structure for the book

## Adding New Content

1. **Create a new chapter** in the appropriate module directory:
   ```bash
   # Example for Module 1, Chapter 5
   touch docs/module-1-foundations/chap-05-new-chapter-title.md
   ```

2. **Follow the chapter template**:
   ```markdown
   ---
   id: chap-05-new-chapter-title
   title: Chapter Title
   sidebar_label: 05. Chapter Title
   ---
   
   # Chapter Title
   
   ## Learning Objectives
   - Objective 1
   - Objective 2
   
   ## Background
   Context and prerequisite knowledge needed...
   
   ## Core Concepts
   Detailed explanation of the main topic...
   
   ## Practical Examples
   Code snippets, simulation results, or real-world implementations...
   
   ## Hands-On Exercise
   Practical task for readers to implement what they've learned...
   
   ## Chapter Summary
   Key takeaways and connection to next chapter...
   
   ## Additional Resources
   Links to relevant papers, libraries, or tools...
   
   ## Discussion Questions
   Thought-provoking questions for deeper understanding...
   ```

3. **Update the sidebar** in `sidebars.js` to include your new chapter.

## Running Tests

To check for broken links and validate content:

```bash
npm run serve
# This serves the built site locally to test the production build
```

For content validation, use:

```bash
npm run build
# If the build succeeds, your content is valid Docusaurus content
```

## Deploying

To deploy your book to a static hosting service (GitHub Pages, Netlify, etc.):

1. Build the static files: `npm run build`
2. Upload the contents of the `build` directory to your hosting service

For GitHub Pages specifically, you can use the deployment script:
```bash
GIT_USER=<Your GitHub username> USE_SSH=true npm run deploy
```

## Next Steps

- Read the [Docusaurus documentation](https://docusaurus.io/docs) to learn more about customizing your book
- Explore the [content and asset guidelines](../spec.md) in the specification document
- Check out the [implementation plan](plan.md) for the complete development roadmap