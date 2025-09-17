# MuBi - Mobile Angular Bilingual Text Comparison App

A mobile-first Angular application built with Material Design for comparing bilingual text paragraphs. This app provides an intuitive interface for editing and comparing text content across two languages.
Uses [bilingua-server](https://github.com/plotnik/bilingua-server) REST API.

## Features

### User Interface
- **Material Design Toolbar** with three action buttons:
  - **Down Arrow** (navigation down)
  - **Up Arrow** (navigation up) 
  - **Checkmark** (save functionality)

- **Dual Text Areas** for editable paragraph comparison:
  - Two vertically stacked text areas
  - Real-time two-way data binding
  - Mobile-optimized input experience

- **Markdown Preview Section**:
  - Two markdown-rendered text labels below the text areas
  - **Add buttons** (Plus icon) positioned to the right of each paragraph
  - One-click text transfer from preview to editor

### Functionality
- Navigate between text pairs using Up/Down controls
- Edit text content in dedicated text areas
- Preview formatted markdown content
- Transfer markdown content to editors with a single tap
- Save current edits with visual feedback (Material Snackbar)
- Responsive mobile-first design

## Technology Stack

- **Angular 20** with standalone components
- **Angular Material** for UI components and theming
- **ngx-markdown** for markdown rendering
- **RxJS** for reactive programming
- **TypeScript** for type safety

## Project Structure

```
src/
├── app/
│   ├── app.ts              # Main component with text comparison logic
│   ├── app.html            # Template with Material Design layout
│   ├── app.css             # Component-specific styles
│   ├── app.config.ts       # App configuration and providers
│   └── services/
│       ├── bilingua.service.ts    # API service for text operations
│       └── state.service.ts       # State management service
├── environments/           # Environment configurations
├── custom-theme.scss      # Material Design custom theme
├── index.html            # App entry point
├── main.ts              # Bootstrap configuration
└── styles.css           # Global styles
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Building

To build the project run:

```bash
ng build --base-href /mu-bi/
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Step-by-Step Creation Guide

This application was built following these key steps:

### 1. Project Setup
```bash
ng new mu-bi --standalone
cd mu-bi
ng add @angular/material
npm install ngx-markdown
ng add @angular/pwa
```

### 2. Material Design Integration
- Configure custom theme in `custom-theme.scss`
- Import necessary Material modules (Toolbar, Button, Icon, FormField, Input, Snackbar)
- Set up responsive layout with Material components

### 3. Component Architecture
- Create standalone main component with Material Design toolbar
- Implement dual text area layout for paragraph comparison
- Add markdown preview section with action buttons

### 4. Service Layer
- **BilinguaService**: Handles API communication for text operations
- **StateService**: Manages application state and initialization

## API Integration

The app integrates with a backend service through the BilinguaService:
- `getPtr()`: Get current text pointer position
- `getPars(shift)`: Retrieve text pairs with offset
- `setPtr(value)`: Update pointer position
- `save(pair)`: Save text pair changes

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Additional Resources

- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
- [Angular Material Documentation](https://material.angular.io/)
- [ngx-markdown Documentation](https://github.com/jfcere/ngx-markdown)
