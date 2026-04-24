# 注音服务网页

一个本地优先的单页网页工具，用于给输入文本标注发音：

- 中文支持普通话拼音
- 中文支持粤语拼音
- 英文支持 IPA 音标
- 结果支持行内标注和 `Token` 卡片两种视图

## 开发命令

```bash
npm install
npm run dev
```

```bash
npm run test
npm run build
```

## 当前能力

- 支持中英混排文本
- 中文文本会按当前模式切换为普通话拼音或粤语拼音
- 英文单词会用本地词典转换为 IPA
- 词典缺失时不会中断整段结果，而是保留原词并显示未找到发音
- 输入区支持一键填充示例文本

## 技术结构

- `src/features/annotator/annotateText.ts`
  - 负责把输入文本串联进分段器与 provider 注册表
- `src/lib/phonetics/segmentText.ts`
  - 负责把文本拆成中文、英文、数字、空白和标点 token
- `src/lib/phonetics/provider.ts`
  - 负责统一的 provider 接口与注册表
- `src/lib/phonetics/providers/`
  - 普通话、粤语、英文三个本地 provider 实现
- `src/features/annotator/components/`
  - 输入、模式切换、结果展示组件

## 已知限制

- 中文当前以轻量分段 + 字级标注为主，复杂词级语义和多音字场景仍可能不够理想
- 粤语默认取主读音，没有在 UI 中展示多候选读音
- 英文依赖本地 CMUdict，专有名词、缩写和非常见词可能缺失
- 空白和标点会保留在结果中，但不会生成真实发音

## 后续扩展

当前架构已经为替换 provider 做了预留。若之后要改成前端调用后端服务，可以复用现有 UI，只替换 provider 注册表：

```ts
import { annotateText } from './src/features/annotator/annotateText'
import { createProviderRegistry } from './src/lib/phonetics/provider'

const registry = createProviderRegistry({
  english: {
    annotate: async (segment) => {
      const response = await fetch('/api/phonetics', {
        method: 'POST',
        body: JSON.stringify({ text: segment.text, language: 'en' }),
      })

      const data = await response.json()

      return [
        {
          ...segment,
          pronunciation: data.pronunciation,
          status: 'ready',
          source: 'english',
        },
      ]
    },
  },
})

await annotateText('hello world', 'mandarin', registry)
```
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
