import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import svelte from '@astrojs/svelte'
import tailwindcss from '@tailwindcss/vite'
import pagefind from 'astro-pagefind'
import { defineConfig } from 'astro/config'
// eslint-disable-next-line import/no-extraneous-dependencies
import { visualizer } from 'rollup-plugin-visualizer'
import Icons from 'unplugin-icons/vite'

import { getGitRevision } from './git-revision.js'
import { satteriContentLinks } from './satteri-links.js'
import ogImages from './src/lib/og/integration.ts'

const gitRevision = getGitRevision()

// https://astro.build/config
export default defineConfig({
  site: 'https://zhangnan013.github.io',
  output: 'static',
  integrations: [ogImages(), mdx(), sitemap(), svelte(), pagefind()],
  markdown: {
    processor: satteri({
      hastPlugins: [satteriContentLinks],
    }),
    syntaxHighlight: 'shiki',
    shikiConfig: {
      themes: {
        light: 'one-light',
        dark: 'one-dark-pro',
      },
    },
  },
  experimental: {
    contentIntellisense: true,
  },
  image: {
    responsiveImages: true,
    layout: 'constrained',
  },
  vite: {
    define: {
      'import.meta.env.PUBLIC_COMMIT_LABEL': JSON.stringify(gitRevision),
    },
    plugins: [
      tailwindcss(),
      Icons({
        compiler: 'svelte',
      }),
      visualizer({
        template: 'sunburst',
        gzipSize: true,
        brotliSize: true,
      }),
    ],
  },
})
