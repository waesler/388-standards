
import { mergeConfig } from 'vite';
import viteConfig from '../vite.config.js';


const config = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],

  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-designs'
  ],

  framework: {
    name: '@storybook/vue3-vite',
    options: {}
  },

  async viteFinal(baseConfig) {
    return mergeConfig(baseConfig, {
      resolve: viteConfig.resolve
    });
  }
};

export default config;
