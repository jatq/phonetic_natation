# 注音服务网页

一个本地优先的注音与发音标注工具。输入中英混排文本后，网页会根据语言类型自动生成对应的发音结果：

- 中文支持普通话拼音
- 中文支持粤语拼音
- 英文支持 IPA 音标
- 支持“行内注音”和“词元卡片”两种结果视图

## 项目特色

- 本地运行，无需依赖在线发音 API
- 适合快速阅读、发音校对和语言学习
- 支持中英混排文本
- 词典缺失时不会让整段结果失败
- 页面已做过一轮视觉升级，适合作为独立工具继续迭代

## 快速开始

### 方式一：直接用启动脚本

```bash
./start.sh
```

这个脚本会自动：

1. 切换到项目根目录
2. 如果没有 `node_modules` 就先执行 `npm install`
3. 启动开发服务器 `npm run dev -- --host 0.0.0.0`

启动后通常可在浏览器访问：

```bash
http://localhost:5173/
```

### 方式二：手动启动

```bash
npm install
npm run dev -- --host 0.0.0.0
```

## 常用命令

```bash
npm run dev
npm run test
npm run build
npm run lint
```

如果只是本机本地开发，`npm run dev` 也可以直接使用。

## 当前能力

- 输入任意中英混排文本
- 中文可切换为普通话拼音或粤语拼音
- 英文自动转为 IPA
- 结果可在以下两种视图之间切换：
  - 行内注音：更适合连续阅读
  - 词元卡片：更适合逐个检查发音细节
- 支持一键填充示例文本
- 支持空态、加载态和错误态反馈

## 技术栈

- `React`
- `TypeScript`
- `Vite`
- `Vitest`
- `pinyin-pro`
- `to-jyutping`
- `@lunarisapp/cmudict`

## 项目结构

```text
src/
  features/
    annotator/
      annotateText.ts               # 注音总编排入口
      model.ts                      # 视图与业务模型
      components/                   # 输入区、结果区、切换控件
  lib/
    phonetics/
      segmentText.ts                # 文本分段
      provider.ts                   # provider 注册与分发
      fallback.ts                   # 缺失结果回退
      arpabetToIpa.ts               # 英文词典音素转 IPA
      providers/
        mandarin.ts                 # 普通话 provider
        cantonese.ts                # 粤语 provider
        english.ts                  # 英文 provider
  test/
    setup.ts                        # 测试初始化
```

## 工作原理

整体流程大致如下：

1. 用户输入文本
2. `segmentText()` 将文本拆成中文、英文、数字、空白和标点 token
3. `provider.ts` 根据 token 类型和当前模式选择不同 provider
4. 中文分别走普通话或粤语 provider，英文走 IPA provider
5. 最终结果统一输出为标准化 token 列表
6. 前端根据同一份结果数据渲染两种视图

## 已知限制

- 中文当前以轻量分段与字级标注为主，复杂词级语义和多音字场景仍可能不够理想
- 粤语默认取主读音，当前 UI 不展示多候选读音
- 英文依赖本地 CMUdict，专有名词、缩写和生僻词可能缺失
- 空白和标点会保留在结果里，但不会生成真实发音
- 英文词典包体积较大，构建时会看到较大的 chunk 提示

## 可扩展性

当前架构已经为替换 provider 做了预留。后续如果要改成“前端调用后端发音服务”，可以保持 UI 不变，只替换 provider 注册表。

示例：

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

## 适合继续做的方向

- 提升多音字和词级上下文判断
- 为粤语增加多候选读音展示
- 增加音频播放能力
- 增加导出或复制标注结果
- 接入后端服务或更强词典来源

## 仓库说明

这是一个前端单页应用项目，默认开发方式是通过 Vite 启动本地开发服务器，而不是直接双击 `index.html` 打开。
