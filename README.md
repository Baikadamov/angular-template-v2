# Angular Template

A modern Angular 20 application template with best-practice folder structure and Tailwind CSS integration.

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Building](#building)
- [Testing](#testing)
- [Folder Structure Guide](#folder-structure-guide)
- [Code Scaffolding](#code-scaffolding)
- [Best Practices](#best-practices)

## 🏗️ Project Structure

```
angular-template/
├── src/
│   ├── app/
│   │   ├── core/                    # Singleton services, guards, interceptors
│   │   │   ├── guards/              # Route guards
│   │   │   ├── interceptors/        # HTTP interceptors
│   │   │   └── services/            # Core services (auth, api, etc.)
│   │   ├── shared/                  # Shared components, directives, pipes
│   │   │   ├── components/          # Reusable components
│   │   │   ├── directives/          # Custom directives
│   │   │   ├── pipes/               # Custom pipes
│   │   │   └── shared.module.ts     # Shared module
│   │   ├── features/                # Feature modules
│   │   │   └── (feature modules go here)
│   │   ├── layout/                  # Layout components
│   │   │   └── components/          # Header, footer, sidebar, etc.
│   │   ├── models/                  # TypeScript interfaces and types
│   │   ├── app.component.ts         # Root component
│   │   ├── app.component.html       # Root template
│   │   ├── app.component.css        # Root styles
│   │   ├── app.component.spec.ts    # Root component tests
│   │   ├── app.module.ts            # Root module
│   │   └── app-routing.module.ts    # Root routing module
│   ├── assets/                      # Static assets
│   │   ├── images/                  # Image files
│   │   ├── fonts/                   # Font files
│   │   └── icons/                   # Icon files
│   ├── environments/                # Environment configurations
│   │   ├── environment.ts           # Development environment
│   │   └── environment.prod.ts      # Production environment
│   ├── styles/                      # Global styles
│   │   ├── _variables.css           # CSS variables
│   │   ├── _mixins.css              # CSS mixins and utilities
│   │   └── _utilities.css           # Utility classes
│   ├── index.html                   # Main HTML file
│   ├── main.ts                      # Application entry point
│   └── styles.css                   # Global styles entry
├── public/                          # Public assets
│   └── favicon.ico                  # Favicon
├── angular.json                     # Angular CLI configuration
├── package.json                     # NPM dependencies
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd angular-template
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200/`

## 💻 Development

### Development Server

Run `ng serve` or `npm start` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Development Workflow

1. **Create Feature Modules**: Organize features in the `src/app/features/` directory
2. **Shared Components**: Place reusable components in `src/app/shared/components/`
3. **Core Services**: Add singleton services in `src/app/core/services/`
4. **Models**: Define TypeScript interfaces in `src/app/models/`
5. **Routing**: Configure routes in feature modules or `app-routing.module.ts`

## 🏗️ Building

### Development Build

```bash
npm run build
```

### Production Build

```bash
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

### Build Optimization

The production build includes:
- Ahead-of-Time (AOT) compilation
- Tree shaking
- Minification
- Output hashing for cache busting

## 🧪 Testing

### Unit Tests

Run unit tests with Karma:

```bash
npm test
```

### Code Coverage

Generate code coverage report:

```bash
ng test --code-coverage
```

## 📁 Folder Structure Guide

### Core Module (`src/app/core/`)

Contains singleton services and application-wide functionality:

- **guards/**: Route guards for authentication and authorization
- **interceptors/**: HTTP interceptors for request/response handling
- **services/**: Core services (AuthService, ApiService, etc.)

**Best Practice**: Import CoreModule only once in AppModule.

### Shared Module (`src/app/shared/`)

Contains reusable components, directives, and pipes:

- **components/**: UI components used across features
- **directives/**: Custom directives
- **pipes/**: Custom pipes for data transformation

**Best Practice**: Import SharedModule in feature modules that need shared functionality.

### Features Module (`src/app/features/`)

Contains feature-specific modules:

```
features/
├── dashboard/
│   ├── components/
│   ├── services/
│   ├── dashboard.module.ts
│   └── dashboard-routing.module.ts
└── user-management/
    ├── components/
    ├── services/
    ├── user-management.module.ts
    └── user-management-routing.module.ts
```

**Best Practice**: Each feature should be self-contained with its own routing.

### Layout Module (`src/app/layout/`)

Contains layout components:

- Header
- Footer
- Sidebar
- Navigation

**Best Practice**: Keep layout components separate from feature components.

### Models (`src/app/models/`)

TypeScript interfaces and types:

```typescript
// user.model.ts
export interface User {
  id: number;
  name: string;
  email: string;
}
```

**Best Practice**: Use interfaces for data models and types for unions/aliases.

## 🎨 Styling with Tailwind CSS v4

This project uses **Tailwind CSS v4** for styling with a modern, utility-first approach.

### Tailwind CSS v4 Setup

The project is configured with Tailwind CSS v4, which includes:

- ✅ **No config file needed**: Tailwind v4 uses CSS-based configuration
- ✅ **@theme directive**: Custom theme configuration in CSS
- ✅ **PostCSS integration**: Automatic processing via `@tailwindcss/postcss`
- ✅ **Custom design tokens**: Integrated with CSS variables

### Configuration Files

- `src/styles.css`: Main stylesheet with Tailwind imports and @theme configuration
- `.postcssrc.json`: PostCSS configuration with Tailwind plugin
- `src/styles/_variables.css`: Legacy CSS custom properties (for backward compatibility)
- `src/styles/_mixins.css`: Reusable CSS patterns
- `src/styles/_utilities.css`: Custom utility classes

### Using Tailwind Classes

Tailwind CSS provides utility classes for rapid UI development:

```html
<!-- Example: Button with Tailwind classes -->
<button class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors">
  Click Me
</button>

<!-- Example: Responsive Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div class="bg-white p-6 rounded-lg shadow-md">Card 1</div>
  <div class="bg-white p-6 rounded-lg shadow-md">Card 2</div>
  <div class="bg-white p-6 rounded-lg shadow-md">Card 3</div>
</div>
```

### Custom Theme Configuration

The project includes custom theme configuration in `src/styles.css` using the `@theme` directive:

```css
@theme {
  /* Custom Colors */
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #06b6d4;

  /* Custom Spacing */
  --spacing-4: 1rem;
  --spacing-8: 2rem;

  /* Custom Border Radius */
  --radius-lg: 0.5rem;
  --radius-full: 9999px;
}
```

### Using Custom Colors

Access custom colors in your HTML:

```html
<div class="bg-primary text-white">Primary Background</div>
<div class="bg-success text-white">Success Background</div>
<div class="text-error">Error Text</div>
```

### Responsive Design

Tailwind CSS includes responsive breakpoints:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

```html
<!-- Responsive example -->
<div class="text-sm md:text-base lg:text-lg xl:text-xl">
  Responsive text size
</div>
```

### Component Styles

You can still use component-specific stylesheets alongside Tailwind:

```typescript
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrl: './example.component.css'
})
```

### Tailwind CSS Resources

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Utility Classes Reference](https://tailwindcss.com/docs/utility-first)
- [Customization Guide](https://tailwindcss.com/docs/theme)

## 🛠️ Code Scaffolding

### Generate Component

```bash
ng generate component features/feature-name/components/component-name
```

### Generate Service

```bash
ng generate service core/services/service-name
```

### Generate Module

```bash
ng generate module features/feature-name --routing
```

### Generate Guard

```bash
ng generate guard core/guards/guard-name
```

### Generate Interceptor

```bash
ng generate interceptor core/interceptors/interceptor-name
```

### Generate Pipe

```bash
ng generate pipe shared/pipes/pipe-name
```

### Generate Directive

```bash
ng generate directive shared/directives/directive-name
```

## 📚 Best Practices

### 1. Module Organization

- **CoreModule**: Import once in AppModule
- **SharedModule**: Import in feature modules
- **Feature Modules**: Lazy load when possible

### 2. Component Design

- Keep components small and focused
- Use smart/dumb component pattern
- Implement OnPush change detection when possible

### 3. Service Design

- Use dependency injection
- Keep services stateless when possible
- Use RxJS for async operations

### 4. Naming Conventions

- Components: `feature-name.component.ts`
- Services: `service-name.service.ts`
- Modules: `module-name.module.ts`
- Guards: `guard-name.guard.ts`

### 5. TypeScript

- Use strict mode
- Define interfaces for all data models
- Avoid `any` type

### 6. Performance

- Implement lazy loading for feature modules
- Use trackBy in *ngFor
- Unsubscribe from observables
- Use OnPush change detection

### 7. Code Quality

- Follow Angular style guide
- Write unit tests
- Use ESLint for code linting
- Document complex logic

## 🔧 Environment Configuration

Configure environment-specific settings in:

- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  appName: 'Angular Template',
  version: '1.0.0'
};
```

## 📦 Dependencies

### Core Dependencies

- **@angular/core**: ^20.0.0
- **@angular/router**: ^20.0.0
- **rxjs**: ~7.8.0
- **tailwindcss**: ^4.1.14

### Development Dependencies

- **@angular/cli**: ^20.0.2
- **typescript**: ~5.8.2
- **karma**: ~6.4.0
- **jasmine**: ~5.7.0

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📞 Support

For support, please open an issue in the repository.

---

**Built with ❤️ using Angular 20 and Tailwind CSS**
