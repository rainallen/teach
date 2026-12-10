import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

/**
 * 中文分词器（对齐 VitePress v2 内置的 tokenizeSearchText 做法）：
 * 先按空白/标点/符号切开，再对含汉字的片段用 Intl.Segmenter 细分。
 * 注意：此函数会被序列化进前端站点数据，必须自包含——
 * 不能引用 import、不能使用闭包变量，否则线上搜索会失效。
 */
function tokenize(text: string): string[] {
  const terms = text.split(/[\n\r\p{Z}\p{P}\p{S}]+/u).filter(Boolean)
  const Segmenter = (Intl as unknown as { Segmenter?: unknown }).Segmenter
  if (typeof Segmenter !== 'function') return terms
  const segmenter = new (Segmenter as new (
    locale: string | undefined,
    options: { granularity: 'word' }
  ) => { segment(input: string): Iterable<{ segment: string }> })(undefined, {
    granularity: 'word'
  })
  return terms.flatMap((term) =>
    /\p{Script=Han}/u.test(term)
      ? Array.from(segmenter.segment(term), (s) => s.segment).filter((w) => w.trim())
      : [term]
  )
}

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: 'Teach-Note · 学习笔记',
    description: '把学习过程写明白，讲给下一个想学的人听',
    base: '/teach/', // GitHub 仓库名，必须带前后斜杠
    lastUpdated: true,
    // cleanUrls 保持默认(false)：GitHub Pages 不做 URL 重写，
    // 开启后直接访问/刷新无扩展名链接会 404。
    themeConfig: {
      nav: [
        { text: '首页', link: '/' },
        { text: 'Git', link: '/git/01-from-zero-to-multi-machine-sync', activeMatch: '/git/' },
        { text: 'AI 开发', link: '/ai-dev/01-from-grilling-to-implement', activeMatch: '/ai-dev/' },
        { text: 'DSH', link: '/dsh/01-execution-structure', activeMatch: '/dsh/' },
        { text: '游戏', link: '/game/01-clockwork-apprentice', activeMatch: '/game/' }
      ],
      sidebar: {
        '/git/': [
          {
            text: 'Git',
            items: [
              { text: '从零到多机同步 · 教学实录', link: '/git/01-from-zero-to-multi-machine-sync' }
            ]
          }
        ],
        '/ai-dev/': [
          {
            text: 'AI 辅助开发',
            items: [
              { text: '从拷问到交付 · 四件套学习笔记', link: '/ai-dev/01-from-grilling-to-implement' },
              { text: '真做过一遍 · word-form 实战', link: '/ai-dev/02-word-form-practice' }
            ]
          }
        ],
        '/dsh/': [
          {
            text: 'DSH（DeepSeek Harness）',
            items: [
              { text: '执行结构 · 放 · 挪 · 拖 · 沉', link: '/dsh/01-execution-structure' }
            ]
          }
        ],
        '/game/': [
          {
            text: '游戏立项',
            items: [
              { text: '《发条学徒》· 一次 24 问的立项', link: '/game/01-clockwork-apprentice' }
            ]
          }
        ]
      },
      socialLinks: [{ icon: 'github', link: 'https://github.com/rainallen/teach' }],
      outline: { level: [2, 3], label: '本页目录' },
      docFooter: { prev: '上一篇', next: '下一篇' },
      lastUpdated: {
        text: '上次更新',
        formatOptions: { dateStyle: 'short', timeStyle: 'short' }
      },
      returnToTopLabel: '回到顶部',
      sidebarMenuLabel: '目录',
      darkModeSwitchLabel: '外观',
      lightModeSwitchTitle: '切换到浅色模式',
      darkModeSwitchTitle: '切换到深色模式',
      search: {
        provider: 'local',
        options: {
          locales: {
            root: {
              translations: {
                button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索笔记' },
                modal: {
                  displayDetails: '显示详细列表',
                  resetButtonTitle: '重置搜索',
                  backButtonTitle: '关闭搜索',
                  noResultsText: '没有找到结果',
                  footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
                }
              }
            }
          },
          miniSearch: {
            options: { tokenize }
          }
        }
      }
    },
    // mermaid 主题：浅色模式生效；深色模式下插件会自动切换为 dark 主题
    mermaid: { theme: 'default' }
  })
)
