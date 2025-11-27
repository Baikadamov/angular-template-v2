# Структура проекта Angular

## 📁 Обзор структуры

```
src/app/
├── core/                    # Синглтон сервисы и основные функции
│   ├── guards/             # Route Guards
│   │   ├── auth.guard.ts
│   │   └── index.ts
│   ├── interceptors/       # HTTP Interceptors
│   │   ├── auth.interceptor.ts
│   │   ├── http-error.interceptor.ts
│   │   └── index.ts
│   ├── services/           # Глобальные сервисы
│   │   ├── api.service.ts
│   │   └── index.ts
│   └── core.module.ts      # Core модуль (импортируется только в AppModule)
│
├── models/                  # Типы данных и модели
│   ├── interfaces/         # TypeScript интерфейсы
│   │   └── user.interface.ts
│   ├── enums/             # Перечисления
│   │   └── user-role.enum.ts
│   └── index.ts
│
├── features/               # Функциональные модули
│   └── home/
│       ├── home.component.ts
│       ├── home.component.html
│       └── home.component.css
│
├── layout/                 # Layout компоненты
│   ├── components/
│   │   ├── navbar/
│   │   └── footer/
│   └── layout.module.ts
│
├── shared/                 # Общие компоненты, директивы, пайпы
│   ├── components/        # Переиспользуемые компоненты
│   ├── directives/        # Кастомные директивы
│   │   ├── highlight.directive.ts
│   │   └── index.ts
│   ├── pipes/            # Кастомные пайпы
│   │   ├── truncate.pipe.ts
│   │   └── index.ts
│   └── shared.module.ts
│
├── utils/                 # Утилитарные функции
│   ├── date.utils.ts
│   └── index.ts
│
├── constants/            # Константы приложения
│   ├── app.constants.ts
│   └── index.ts
│
├── app.component.ts
├── app.module.ts
└── app-routing.module.ts

src/
├── environments/         # Конфигурация окружений
│   ├── environment.ts              # Production
│   └── environment.development.ts  # Development
├── assets/              # Статические файлы
└── styles.css          # Глобальные стили
```

## 📖 Описание папок

### 🔐 Core Module
**Назначение:** Содержит синглтон сервисы, guards, interceptors. Импортируется только один раз в AppModule.

#### Guards
Защита маршрутов (CanActivate, CanDeactivate, CanLoad)

**Примеры использования:**
```typescript
// В routing модуле
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [AuthGuard]
}
```

#### Interceptors
HTTP перехватчики для модификации запросов/ответов

**Регистрация в CoreModule:**
```typescript
providers: [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: HttpErrorInterceptor,
    multi: true
  }
]
```

#### Services
Глобальные сервисы (API, Auth, Storage и т.д.)

### 📦 Models
**Назначение:** Типы данных, интерфейсы, enums

**Примеры:**
```typescript
// interfaces/user.interface.ts
export interface User {
  id: number;
  email: string;
  firstName: string;
}

// enums/user-role.enum.ts
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}
```

**Импорт:**
```typescript
import { User, UserRole } from '@models';
```

### 🎨 Features
**Назначение:** Функциональные модули приложения (feature modules)

Каждая фича должна содержать:
- Компоненты
- Сервисы (специфичные для фичи)
- Роутинг модуль
- Feature модуль

**Пример структуры:**
```
features/
└── users/
    ├── components/
    ├── services/
    ├── users.module.ts
    └── users-routing.module.ts
```

### 🏗️ Layout
**Назначение:** Компоненты макета приложения (header, footer, sidebar)

### 🔄 Shared
**Назначение:** Переиспользуемые компоненты, директивы, пайпы

#### Directives
Кастомные директивы

**Пример использования:**
```html
<div appHighlight [highlightColor]="'lightblue'">
  Наведи на меня
</div>
```

#### Pipes
Кастомные пайпы для трансформации данных

**Пример использования:**
```html
<p>{{ longText | truncate:50:true }}</p>
```

### 🛠️ Utils
**Назначение:** Утилитарные функции и хелперы

**Пример:**
```typescript
import { DateUtils } from '@utils';

const formatted = DateUtils.formatDate(new Date());
```

### 📋 Constants
**Назначение:** Константы приложения

**Пример:**
```typescript
import { APP_CONSTANTS, STORAGE_KEYS } from '@constants';

const appName = APP_CONSTANTS.APP_NAME;
localStorage.setItem(STORAGE_KEYS.TOKEN, token);
```

## 🚀 Быстрый старт

### 1. Импорт CoreModule в AppModule

```typescript
import { CoreModule } from './core/core.module';

@NgModule({
  imports: [
    BrowserModule,
    CoreModule, // Импортируем только здесь!
    // ... другие модули
  ]
})
export class AppModule { }
```

### 2. Настройка путей в tsconfig.json

Добавьте алиасы для удобного импорта:

```json
{
  "compilerOptions": {
    "paths": {
      "@core/*": ["src/app/core/*"],
      "@models/*": ["src/app/models/*"],
      "@shared/*": ["src/app/shared/*"],
      "@features/*": ["src/app/features/*"],
      "@utils/*": ["src/app/utils/*"],
      "@constants/*": ["src/app/constants/*"],
      "@environments/*": ["src/environments/*"]
    }
  }
}
```

### 3. Использование Environment

```typescript
import { environment } from '@environments/environment';

const apiUrl = environment.apiUrl;
```

## 📝 Best Practices

1. **CoreModule** - импортируется только один раз в AppModule
2. **SharedModule** - импортируется в каждом feature модуле
3. **Models** - используйте интерфейсы для типизации данных
4. **Guards** - защищайте роуты от несанкционированного доступа
5. **Interceptors** - используйте для обработки HTTP запросов/ответов
6. **Services** - используйте `providedIn: 'root'` для синглтон сервисов
7. **Constants** - храните магические значения в константах
8. **Utils** - выносите переиспользуемую логику в утилиты

## 🎯 Следующие шаги

1. Настройте API сервис с вашим базовым URL
2. Реализуйте AuthGuard и AuthService
3. Добавьте HTTP interceptors в CoreModule
4. Создайте необходимые интерфейсы в models/
5. Разработайте ваши feature модули

## 📚 Дополнительные ресурсы

- [Angular Style Guide](https://angular.io/guide/styleguide)
- [Angular Architecture Patterns](https://angular.io/guide/architecture)
- [RxJS Best Practices](https://rxjs.dev/guide/overview)
