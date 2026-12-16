import css from '@eslint/css';
import { tailwind4 } from 'tailwind-csstree';

import {
  type Config,
  type Plugin,
  type Rules,

  GLOB_CSS,
} from '../core';

const { configs: cssConfigs } = css;

// Poupe-specific CSS rules
export const poupeCssRules: Rules = {
  // tailwind-csstree's @apply parser stops at an at-keyword, so container
  // query variants such as `@sm:p-6` fail prelude validation
  'css/no-invalid-at-rules': 'off',

  // CSS nesting (&) is widely supported across all major browsers
  'css/use-baseline': ['error', { allowSelectors: ['nesting'] }],
};

// tailwind-csstree's tailwind4 defines the Tailwind v4 at-rules:
//   @apply, @import, @config, @theme, @source, @utility,
//   @variant, @custom-variant, @slot, @plugin, @reference
//
// We extend with @tailwind for legacy v3 compatibility.
//
// tailwind-csstree 0.1.5 changed tailwind4 from Partial<SyntaxConfig>
// to SyntaxExtensionCallback (requires @eslint/css >= 1.0.0).
type SyntaxExtensionCallback = typeof tailwind4;

const customSyntax: SyntaxExtensionCallback = (previous, assign) => {
  const tw = tailwind4(previous, assign);
  return {
    ...tw,
    atrules: {
      ...tw.atrules,
      tailwind: {
        prelude: 'base | components | utilities | variants',
      },
    },
  };
};

export const poupeCSSConfigs: Config[] = [{
  name: 'poupe/css',
  files: [GLOB_CSS],
  plugins: {
    css: css as unknown as Plugin,
  },
  language: 'css/css',
  languageOptions: { tolerant: true, customSyntax },
  rules: {
    ...cssConfigs.recommended.rules,
    ...poupeCssRules,
  },
}];
