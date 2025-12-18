# Інструкція з встановлення та запуску додатку "Новини Світу" на Windows

## Передумови

Перед встановленням переконайтеся, що у вас встановлено:

1. **Node.js** (версія 18 або новіша)
   - Завантажте з офіційного сайту: https://nodejs.org/
   - Виберіть версію LTS (Long Term Support)
   - Запустіть інсталятор і слідуйте інструкціям
   - Перевірте встановлення, відкривши Command Prompt і виконавши:
     ```
     node --version
     npm --version
     ```

2. **Git** (опціонально, для клонування репозиторію)
   - Завантажте з: https://git-scm.com/download/win

## Крок 1: Отримання API ключа від NewsAPI

1. Перейдіть на сайт: https://newsapi.org/
2. Натисніть кнопку "Get API Key"
3. Зареєструйтеся (безкоштовно)
4. Скопіюйте свій API ключ

## Крок 2: Завантаження проєкту

Відкрийте Command Prompt або PowerShell і перейдіть до папки, де хочете зберегти проєкт:

```bash
cd C:\Users\YourUsername\Documents
```

Якщо у вас є архів з проєктом, розпакуйте його. Якщо це Git репозиторій:

```bash
git clone <repository-url>
cd news-app
```

## Крок 3: Встановлення Backend (Server)

1. Відкрийте Command Prompt

3. Встановіть залежності:
   ```bash
   npm install
   ```

4. Створіть файл `.env` :
   ```bash
   copy .env.example .env
   ```

5. Відкрийте файл `.env` у текстовому редакторі (Notepad++, VS Code) і додайте ваш API ключ:
   ```
   VITE_NEWS_API_KEY=ваш_api_ключ_тут
   PORT=5000
   ```

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
